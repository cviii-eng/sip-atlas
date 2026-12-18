// 風味探索的暫存狀態：從詳情返回時還原偏好與結果。不操作 DOM。

import { TASTE_AXES } from "./recommend.js";

export const FINDER_KEY = "sip-atlas:finder:v1";

function parsePreference(value, allowed) {
  if (!value || typeof value !== "object" || !value.taste || !Array.isArray(value.aromas)) return null;
  const isTaste = (v) => v === null || (Number.isInteger(v) && v >= 0 && v <= 5);
  if (!TASTE_AXES.every((axis) => isTaste(value.taste[axis]))) return null;
  return {
    base: allowed.bases.includes(value.base) ? value.base : null,
    taste: Object.fromEntries(TASTE_AXES.map((axis) => [axis, value.taste[axis]])),
    // 順序跟表單一致，才能和表單目前的值比對。
    aromas: allowed.aromas.filter((id) => value.aromas.includes(id)),
  };
}

// 壞掉或不合法的內容回傳 null，頁面改用預設。
export function parseFinderState(text, allowed) {
  let saved;
  try {
    saved = JSON.parse(text);
  } catch {
    return null;
  }
  const current = parsePreference(saved?.current, allowed);
  if (!current) return null;
  return {
    current,
    submitted: parsePreference(saved.submitted, allowed),
    tiesOpen: saved.tiesOpen === true,
    scrollY: Number.isFinite(saved.scrollY) ? Math.max(0, saved.scrollY) : 0,
  };
}

// 只有返回／重新整理，或直接從詳情頁過來才還原；其他進入方式從預設開始。
export function shouldRestore(navigationType, referrer, pageUrl) {
  if (navigationType === "back_forward" || navigationType === "reload") return true;
  try {
    return new URL(referrer).href.split(/[?#]/)[0] === new URL("cocktail.html", pageUrl).href;
  } catch {
    return false;
  }
}
