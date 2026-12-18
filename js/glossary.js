// 酒款欄位 → basics.html 詞條錨點。不操作 DOM。

// 家族 id 和詞條 id 不同：詞條 sour 是味覺的「酸」。沒列出的家族沒有詞條。
const FAMILY_TERMS = { sour: "sour-family", "spirit-forward": "spirit-forward" };

const TERM_OF = {
  glassware: (id) => ({ group: "glassware", id }),
  techniques: (id) => ({ group: "techniques", id }),
  mouthfeel: () => ({ group: "flavors", id: "mouthfeel" }),
  families: (id) => ({ group: "flavors", id: Object.hasOwn(FAMILY_TERMS, id) ? FAMILY_TERMS[id] : null }),
};

// 沒有對應詞條時回傳 null，畫面只顯示文字。
export function termHref(entries, field, id) {
  const term = TERM_OF[field]?.(id);
  const found = term && entries.some((entry) => entry.id === term.id && entry.group === term.group);
  return found ? `basics.html#${term.id}` : null;
}
