import assert from "node:assert/strict";
import test from "node:test";

import { parseFinderState, shouldRestore } from "../js/finder-state.js";

const allowed = { bases: ["gin", "rum"], aromas: ["citrus", "herbal"] };
const current = { base: "gin", taste: { sour: 0, sweet: null, bitter: 5, spirit: 3 }, aromas: ["citrus", "herbal"] };

test("偏好、送出的條件、同分展開與捲動位置可來回還原，0 與不拘不混淆", () => {
  const saved = { current, submitted: { ...current, base: null }, tiesOpen: true, scrollY: 640 };
  assert.deepEqual(parseFinderState(JSON.stringify(saved), allowed), saved);
});

test("還沒送出時 submitted 為 null", () => {
  const state = parseFinderState(JSON.stringify({ current, submitted: null }), allowed);
  assert.deepEqual(state, { current, submitted: null, tiesOpen: false, scrollY: 0 });
});

test("不存在的基酒與香氣會去掉，香氣順序照表單", () => {
  const state = parseFinderState(
    JSON.stringify({ current: { ...current, base: "x", aromas: ["herbal", "x", "citrus"] } }), allowed);
  assert.equal(state.current.base, null);
  assert.deepEqual(state.current.aromas, ["citrus", "herbal"]);
});

test("損毀或不合法的內容回傳 null", () => {
  const bad = { ...current, taste: { ...current.taste, sour: 9 } };
  for (const text of [null, "", "{", "null", "[]", "{}", JSON.stringify({ current: bad })]) {
    assert.equal(parseFinderState(text, allowed), null);
  }
});

test("只在返回、重新整理或從詳情頁過來時還原", () => {
  const page = "https://example.test/~student/project/finder.html";
  const from = (path) => `https://example.test/~student/project/${path}`;
  assert.equal(shouldRestore("back_forward", "", page), true);
  assert.equal(shouldRestore("reload", "", page), true);
  assert.equal(shouldRestore("navigate", from("cocktail.html?id=negroni"), page), true);
  assert.equal(shouldRestore("navigate", from("index.html"), page), false);
  assert.equal(shouldRestore("navigate", "https://other.test/~student/project/cocktail.html", page), false);
  assert.equal(shouldRestore("navigate", "", page), false);
});
