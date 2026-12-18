import assert from "node:assert/strict";
import test from "node:test";

import {
  DEFAULT_STATE,
  activeFilterCount,
  buildAllowed,
  countOptions,
  filterCocktails,
  inputText,
  matchesQuery,
  normalize,
  paginate,
  parseState,
  serializeState,
  sortCocktails,
} from "../js/search.js";

// 以下酒款是測試用的虛構資料，只含搜尋與篩選需要的欄位。
function make(id, nameEn, nameZh, options = {}) {
  return {
    id,
    nameEn,
    nameZh,
    aliases: options.aliases ?? [],
    ibaCategory: options.category ?? "unforgettables",
    bases: options.bases ?? ["gin"],
    aromas: options.aromas ?? [],
    drinkFormat: options.format ?? "short",
    carbonation: options.carbonation ?? "still",
    featuredRank: options.featuredRank ?? null,
  };
}

const list = [
  make("piña", "Piña Test", "鳳梨測試", { bases: ["rum"], aromas: ["tropical"], category: "contemporary", format: "long" }),
  make("tommys", "Tommy's Test", "湯米測試", { bases: ["tequila"], aromas: ["citrus"], category: "new-era" }),
  make("alpha", "Alpha Sour", "阿爾法", { aliases: ["甲酒"], aromas: ["citrus", "herbal"], featuredRank: 2 }),
  make("beta", "beta fizz", "貝塔", { bases: ["gin", "rum"], aromas: ["herbal"], carbonation: "sparkling", format: "long", featuredRank: 1 }),
];

const state = (overrides = {}) => ({ ...DEFAULT_STATE, base: [], aroma: [], ...overrides });
const ids = (items) => items.map((c) => c.id);

test("正規化去除重音、撇號，連字號與全形字統一", () => {
  assert.equal(normalize("  Piña   Colada "), "pina colada");
  assert.equal(normalize("Tommy’s"), "tommys");
  assert.equal(normalize("Dark-n-Stormy"), "dark n stormy");
  assert.equal(normalize("ＮＥＧＲＯＮＩ"), "negroni");
});

test("中文名、英文名、別名都能命中", () => {
  assert.ok(matchesQuery(list[2], "阿爾法"));
  assert.ok(matchesQuery(list[2], "alpha"));
  assert.ok(matchesQuery(list[2], "甲酒"));
  assert.ok(matchesQuery(list[0], "pina"));
  assert.ok(matchesQuery(list[1], "tommys"));
  assert.ok(matchesQuery(list[1], "Tommy's"));
  assert.ok(!matchesQuery(list[2], "beta"));
});

test("多個詞必須全部命中，空白查詢全部符合", () => {
  assert.ok(matchesQuery(list[2], "alpha sour"));
  assert.ok(!matchesQuery(list[2], "alpha fizz"));
  assert.ok(matchesQuery(list[2], "   "));
});

test("搜尋字當純文字，不當 regex", () => {
  assert.ok(!matchesQuery(list[2], ".*"));
  assert.ok(!matchesQuery(list[2], "(a"));
});

test("同組聯集、不同組交集", () => {
  assert.deepEqual(ids(filterCocktails(list, state({ base: ["rum", "tequila"] }))), ["piña", "tommys", "beta"]);
  assert.deepEqual(ids(filterCocktails(list, state({ base: ["gin"], aroma: ["citrus"] }))), ["alpha"]);
  assert.deepEqual(ids(filterCocktails(list, state({ format: "long", carbonation: "sparkling" }))), ["beta"]);
  assert.deepEqual(ids(filterCocktails(list, state({ category: "new-era", base: ["gin"] }))), []);
});

test("搜尋停頓時輸入框保留空格，條件改變時才更新", () => {
  assert.equal(inputText("pina ", "pina"), "pina ");
  assert.equal(inputText(" pina  colada ", "pina  colada"), " pina  colada ");
  assert.equal(inputText("  ", ""), "  ");
  assert.equal(inputText("pina ", ""), "");
  assert.equal(inputText("", "negroni"), "negroni");
});

test("排序：A–Z、Z–A 不分大小寫，精選優先後再依英文名", () => {
  assert.deepEqual(ids(sortCocktails(list, "az")), ["alpha", "beta", "piña", "tommys"]);
  assert.deepEqual(ids(sortCocktails(list, "za")), ["tommys", "piña", "beta", "alpha"]);
  assert.deepEqual(ids(sortCocktails(list, "featured")), ["beta", "alpha", "piña", "tommys"]);
});

test("分頁每頁 12 款，頁碼夾到有效範圍", () => {
  const many = Array.from({ length: 30 }, (_, i) => i);
  assert.deepEqual(paginate(many, 3), { page: 3, pageCount: 3, items: many.slice(24) });
  assert.equal(paginate(many, 99).page, 3);
  assert.equal(paginate(many, 0).page, 1);
  assert.deepEqual(paginate([], 2), { page: 1, pageCount: 1, items: [] });
  assert.equal(paginate(Array.from({ length: 54 }), 1).pageCount, 5);
});

test("款數只套用其他組條件", () => {
  const s = state({ base: ["gin"], aroma: ["citrus"] });
  const bases = countOptions(list, s, "base", ["gin", "rum", "tequila"]);
  assert.equal(bases.total, 2);
  assert.deepEqual([...bases.counts], [["gin", 1], ["rum", 0], ["tequila", 1]]);
  const aromas = countOptions(list, s, "aroma", ["citrus", "herbal", "tropical"]);
  assert.deepEqual([...aromas.counts], [["citrus", 1], ["herbal", 2], ["tropical", 0]]);
});

const allowed = buildAllowed(list, ["unforgettables", "contemporary", "new-era"]);

test("網址參數還原條件，不合法的值回預設", () => {
  const parsed = parseState(
    "?q=%20gin%20&category=bogus&base=gin&base=rum&base=gin&base=vodka&aroma=citrus&format=long&carbonation=x&sort=zz&page=-3",
    allowed,
  );
  assert.deepEqual(parsed, {
    q: "gin",
    category: "",
    base: ["gin", "rum"],
    aroma: ["citrus"],
    format: "long",
    carbonation: "",
    sort: "az",
    page: 1,
  });
  assert.equal(parseState("?page=abc", allowed).page, 1);
  assert.equal(parseState("?page=4", allowed).page, 4);
});

test("序列化省略預設值，可來回還原", () => {
  assert.equal(serializeState(state()), "");
  const s = state({ q: "pina colada", category: "contemporary", base: ["rum"], aroma: ["citrus", "herbal"], sort: "featured", page: 2 });
  const text = serializeState(s);
  assert.equal(text, "?q=pina+colada&category=contemporary&base=rum&aroma=citrus&aroma=herbal&sort=featured&page=2");
  assert.deepEqual(parseState(text, allowed), s);
});

test("作用中條件數不含搜尋與排序", () => {
  assert.equal(activeFilterCount(state({ q: "x", sort: "za", base: ["gin", "rum"], format: "long" })), 3);
});
