import { loadData } from "./data.js";
import { el, errorAlert, loadingGrid, renderCardGrid } from "./cards.js";
import { getFavorites, isPersistent, onFavoritesChange } from "./storage.js";

const GRID = "row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 g-lg-4";
const ui = {
  title: document.getElementById("fav-title"),
  count: document.getElementById("fav-count"),
  alert: document.getElementById("fav-alert"),
  list: document.getElementById("fav-list"),
};

let data = null;
let shownIds = [];
const STORAGE_WARNING = "此瀏覽器目前無法儲存收藏，換頁或重新整理後可能遺失。可能的原因：瀏覽器封鎖了網站資料，或儲存空間已滿。";

function emptyState(persistent) {
  return el("div", { className: "empty" }, [
    el("h2", { text: "還沒有收藏的酒款" }),
    persistent ? el("p", { className: "measure", text: "按酒卡上的愛心，喜歡的酒就會留在這裡。" }) : null,
    el("div", { className: "d-flex flex-wrap gap-2" }, [
      el("a", { className: "btn btn-primary", href: "library.html", text: "到圖鑑找酒" }),
      el("a", { className: "btn btn-outline-primary", href: "finder.html", text: "探索我的風味" }),
    ]),
  ]);
}

function render() {
  const cocktails = getFavorites().map((id) => data.byId.get(id)).filter(Boolean);
  shownIds = cocktails.map((c) => c.id);
  const persistent = isPersistent();

  ui.count.replaceChildren(...(cocktails.length ? ["共 ", el("b", { className: "num", text: String(cocktails.length) }), " 款"] : []));
  ui.alert.replaceChildren(
    ...(persistent ? [] : [el("div", { className: "alert alert-warning mb-4", role: "alert", text: STORAGE_WARNING })]),
  );
  ui.list.replaceChildren(
    ...(cocktails.length
      ? [el("h2", { className: "visually-hidden", text: "已收藏的酒款" }), renderCardGrid(cocktails, data, { className: GRID })]
      : [emptyState(persistent)]),
  );
}

const favButtons = () => [...ui.list.querySelectorAll(".btn-fav")];

// 取消收藏會移除卡片，焦點移到相鄰的卡；復原後回到復原的那張。
function rerender() {
  const before = shownIds;
  const active = document.activeElement;
  const removedIndex = favButtons().indexOf(active);
  const fromToast = Boolean(active?.closest(".toast")) || active === document.body;

  render();

  const buttons = favButtons();
  const added = shownIds.find((id) => !before.includes(id));
  if (added && fromToast) {
    buttons[shownIds.indexOf(added)]?.focus();
  } else if (removedIndex !== -1 && !ui.list.contains(active)) {
    (buttons[Math.min(removedIndex, buttons.length - 1)] ?? ui.title).focus();
  }
}

async function start(retry = false) {
  ui.list.replaceChildren(loadingGrid(3, GRID));
  try {
    data = await loadData();
  } catch {
    ui.list.replaceChildren(errorAlert("酒款資料讀取失敗，請檢查網路後重試。", () => start(true)));
    if (retry) ui.list.querySelector(".alert button").focus();
    return;
  }
  render();
  onFavoritesChange(rerender);
}

start();
