// 收藏：localStorage 存 id 陣列，最新在前。不能寫入時改存在頁面記憶體。

const KEY = "sip-atlas:favorites:v1";
const ID_PATTERN = /^[a-z0-9-]+$/;

let memory = null; // 寫入失敗後改用這份
const listeners = new Set();

function clean(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id) => typeof id === "string" && ID_PATTERN.test(id)))];
}

function readStored() {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? clean(JSON.parse(raw)) : [];
  } catch {
    return [];
  }
}

function write(ids) {
  if (memory) {
    memory = ids;
    return false;
  }
  try {
    window.localStorage.setItem(KEY, JSON.stringify(ids));
    return true;
  } catch {
    memory = ids;
    return false;
  }
}

export function getFavorites() {
  return memory ? [...memory] : readStored();
}

// 收藏頁不會先寫入，所以用測試值確認能不能儲存。
function canWrite() {
  try {
    window.localStorage.setItem(`${KEY}:test`, "1");
    window.localStorage.removeItem(`${KEY}:test`);
    return true;
  } catch {
    return false;
  }
}

export function isPersistent() {
  return memory === null && canWrite();
}

export function isFavorite(id) {
  return getFavorites().includes(id);
}

// 回傳 { saved, persisted, index }；index 是取消前的位置，給「復原」用。
export function toggleFavorite(id) {
  const ids = getFavorites();
  const index = ids.indexOf(id);
  const saved = index === -1;
  const next = saved ? [id, ...ids] : ids.filter((item) => item !== id);
  const persisted = write(next);
  notify();
  return { saved, persisted, index };
}

export function restoreFavorite(id, index) {
  const ids = getFavorites().filter((item) => item !== id);
  ids.splice(Math.min(Math.max(0, index), ids.length), 0, id);
  const persisted = write(ids);
  notify();
  return { saved: true, persisted, index };
}

export function onFavoritesChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  for (const listener of listeners) listener(getFavorites());
}

window.addEventListener("storage", (event) => {
  if (event.key === KEY || event.key === null) notify();
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) notify();
});
