import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { termHref } from "../js/glossary.js";

const read = (name) => JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), "utf8"));
const { entries } = read("glossary.json");
const { cocktails } = read("cocktails.json");

test("酸酒類連到家族詞條，不是味覺的酸", () => {
  assert.equal(termHref(entries, "families", "sour"), "basics.html#sour-family");
  assert.equal(termHref(entries, "families", "spirit-forward"), "basics.html#spirit-forward");
});

test("沒有詞條的家族與杯型不給連結", () => {
  for (const id of ["aperitif", "fizz-collins", "tropical", "coffee", "savory", "highball", "dessert"]) {
    assert.equal(termHref(entries, "families", id), null);
  }
  assert.equal(termHref(entries, "glassware", "collins"), null);
  assert.equal(termHref(entries, "glassware", "unknown"), null);
  assert.equal(termHref(entries, "glassware", "shake"), null);
});

test("口感都連到口感詞條", () => {
  for (const id of ["light", "rounded", "silky", "creamy", "foamy"]) {
    assert.equal(termHref(entries, "mouthfeel", id), "basics.html#mouthfeel");
  }
});

test("已發佈酒款的杯型與技法都有詞條", () => {
  for (const cocktail of cocktails) {
    assert.equal(termHref(entries, "glassware", cocktail.glass), `basics.html#${cocktail.glass}`);
    for (const id of cocktail.techniques) assert.equal(termHref(entries, "techniques", id), `basics.html#${id}`);
  }
});

test("詞條讀取失敗時不給連結", () => {
  assert.equal(termHref([], "glassware", "coupe"), null);
});
