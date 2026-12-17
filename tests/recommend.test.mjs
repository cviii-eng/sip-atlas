import assert from "node:assert/strict";
import test from "node:test";

import { getAromaCounts, rankCocktails } from "../js/recommend.js";

// 以下分數都是測試用的虛構資料。
function make(id, [sour, sweet, bitter, spirit], options = {}) {
  return {
    id,
    nameEn: options.nameEn ?? id,
    status: options.status ?? "published",
    rating: { status: options.rating ?? "calibrated" },
    taste: { sour, sweet, bitter, spirit },
    bases: options.bases ?? ["gin"],
    aromas: options.aromas ?? [],
    featuredRank: options.featuredRank ?? null,
  };
}

const prefer = (taste = {}, aromas = [], base = null) => ({
  base,
  taste: { sour: null, sweet: null, bitter: null, spirit: null, ...taste },
  aromas,
});

const ids = (items) => items.map((item) => item.cocktail.id);

test("香氣未命中會改變非同分的排名", () => {
  const list = [
    make("a", [5, 2, 0, 0], { aromas: ["herbal"] }),
    make("b", [4, 2, 0, 0], { aromas: ["citrus"] }),
  ];
  const { primary } = rankCocktails(list, prefer({ sour: 5, sweet: 2 }, ["citrus"]));
  assert.deepEqual(ids(primary), ["b", "a"]);
  assert.equal(primary[0].score, 0.5);
  assert.equal(primary[1].score, 1);
  assert.deepEqual(primary[1].missingAromas, ["citrus"]);
});

test("多個香氣依未命中比例計分，重複選取只算一次", () => {
  const list = [make("a", [3, 3, 0, 0], { aromas: ["citrus"] })];
  const { primary } = rankCocktails(
    list,
    prefer({ sour: 3 }, ["citrus", "herbal", "citrus"]),
  );
  assert.equal(primary[0].aromaPenalty, 0.5);
  assert.equal(primary[0].score, 0.5);
});

test("酒感參與計分，0 和不拘不同", () => {
  const list = [make("light", [0, 0, 0, 1]), make("strong", [0, 0, 0, 5])];
  assert.deepEqual(ids(rankCocktails(list, prefer({ spirit: 5 })).primary), ["strong", "light"]);
  assert.deepEqual(ids(rankCocktails(list, prefer({ spirit: 0 })).primary), ["light", "strong"]);
  assert.equal(rankCocktails(list, prefer()).mode, "featured");
});

test("第三名同分的酒款全部放入 boundaryTies", () => {
  const list = ["e", "d", "c", "b", "a"].map((id) => make(id, [3, 0, 0, 0]));
  list.push(make("far", [0, 0, 0, 0]));
  const result = rankCocktails(list, prefer({ sour: 3 }));
  assert.deepEqual(ids(result.primary), ["a", "b", "c"]);
  assert.deepEqual(ids(result.boundaryTies), ["d", "e"]);
  assert.equal(result.rankedCount, 6);
});

test("組成不同但總分相同時視為同分", () => {
  const list = [
    make("taste-gap", [2, 2, 2, 0], { aromas: ["citrus"] }),
    make("aroma-gap", [3, 3, 3, 0]),
    make("x", [3, 3, 3, 0], { aromas: ["citrus"] }),
    make("y", [3, 3, 3, 0], { aromas: ["citrus"] }),
  ];
  const result = rankCocktails(list, prefer({ sour: 3, sweet: 3, bitter: 3 }, ["citrus"]));
  assert.deepEqual(ids(result.primary), ["x", "y", "aroma-gap"]);
  assert.deepEqual(ids(result.boundaryTies), ["taste-gap"]);
});

test("只選香氣時排除零命中，全部零命中時回報", () => {
  const list = [make("a", [1, 1, 1, 1], { aromas: ["coffee"] }), make("b", [1, 1, 1, 1])];
  assert.deepEqual(ids(rankCocktails(list, prefer({}, ["coffee"])).primary), ["a"]);
  const none = rankCocktails(list, prefer({}, ["nutty"]));
  assert.equal(none.mode, "no-aroma-matches");
  assert.equal(none.candidateCount, 2);
});

test("味覺也有指定時，香氣零命中仍可入榜", () => {
  const result = rankCocktails([make("a", [1, 1, 1, 1])], prefer({ sour: 1 }, ["nutty"]));
  assert.equal(result.mode, "ranked");
  assert.equal(result.primary[0].score, 1);
});

test("基酒先篩選，支援多基酒和零候選", () => {
  const list = [
    make("mixed", [1, 1, 1, 1], { bases: ["gin", "rum"] }),
    make("gin-only", [1, 1, 1, 1]),
  ];
  assert.deepEqual(ids(rankCocktails(list, prefer({ sour: 1 }, [], "rum")).primary), ["mixed"]);
  assert.equal(rankCocktails(list, prefer({ sour: 1 }, [], "vodka")).mode, "no-candidates");
});

test("全不拘依精選排序，不計分", () => {
  const list = [
    make("none", [1, 1, 1, 1], { nameEn: "A" }),
    make("second", [1, 1, 1, 1], { featuredRank: 2 }),
    make("first", [1, 1, 1, 1], { featuredRank: 1 }),
  ];
  const result = rankCocktails(list, prefer());
  assert.deepEqual(ids(result.primary), ["first", "second", "none"]);
  assert.equal(result.primary[0].score, null);
  assert.deepEqual(result.boundaryTies, []);
});

test("草稿、未校準和缺分數的酒款不進推薦", () => {
  const list = [
    make("draft", [1, 1, 1, 1], { status: "draft" }),
    make("unrated", [1, 1, 1, 1], { rating: "draft" }),
    make("missing", [1, null, 1, 1]),
    make("invalid", [6, 1, 1, 1]),
    make("ok", [1, 1, 1, 1]),
  ];
  assert.deepEqual(ids(rankCocktails(list, prefer({ sour: 1 })).primary), ["ok"]);
});

test("香氣款數依基酒計算，並保留零款", () => {
  const list = [
    make("a", [1, 1, 1, 1], { aromas: ["citrus"] }),
    make("b", [1, 1, 1, 1], { aromas: ["citrus", "coffee"], bases: ["vodka"] }),
    make("c", [1, 1, 1, 1], { aromas: ["citrus"], status: "draft" }),
  ];
  assert.deepEqual(getAromaCounts(list, null, ["citrus", "coffee", "nutty"]), {
    citrus: 2,
    coffee: 1,
    nutty: 0,
  });
  assert.deepEqual(getAromaCounts(list, "gin", ["citrus", "coffee"]), { citrus: 1, coffee: 0 });
});

test("不合法的偏好值會報錯，輸入資料不會被改動", () => {
  const list = [make("b", [1, 1, 1, 1]), make("a", [1, 1, 1, 1])];
  assert.throws(() => rankCocktails(list, prefer({ sour: 6 })), RangeError);
  rankCocktails(list, prefer({ sour: 1 }));
  assert.deepEqual(list.map((item) => item.id), ["b", "a"]);
});
