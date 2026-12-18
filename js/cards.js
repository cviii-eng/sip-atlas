// 共用酒卡、收藏鍵與 Toast。各頁只透過這裡建立酒卡。

import { assetUrl } from "./data.js";
import { getFavorites, onFavoritesChange, restoreFavorite, toggleFavorite } from "./storage.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const HEART = "M12 20.2C5.6 15.6 3 12.4 3 8.9 3 6.2 5 4.3 7.5 4.3c1.9 0 3.5 1 4.5 2.8 1-1.8 2.6-2.8 4.5-2.8C19 4.3 21 6.2 21 8.9c0 3.5-2.6 6.7-9 11.3Z";
const GLASS_SVGS = new Set([
  "cocktail", "coupe", "flute", "highball", "hurricane", "irish-coffee", "julep", "mule-mug", "old-fashioned", "wine-glass",
]);
const IMAGE_PATH = /^images\/[a-z0-9/_.-]+\.(webp|svg|png|jpg)$/;

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === "text") node.textContent = value;
    else if (key === "className") node.className = value;
    else node.setAttribute(key, value === true ? "" : String(value));
  }
  for (const child of [].concat(children)) {
    if (child) node.append(child);
  }
  return node;
}

export function icon(paths, size = 20, strokeWidth = 1.8) {
  const svg = document.createElementNS(SVG_NS, "svg");
  for (const [key, value] of Object.entries({
    width: size, height: size, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", "stroke-width": strokeWidth,
    "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true",
  })) svg.setAttribute(key, value);
  for (const d of [].concat(paths)) {
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", d);
    svg.append(path);
  }
  return svg;
}

export const heartIcon = (size = 22) => icon(HEART, size);

export function cocktailUrl(id) {
  return `cocktail.html?id=${encodeURIComponent(id)}`;
}

export function categoryBadge(cocktail, data) {
  if (!cocktail.ibaCategory) return null;
  return el("span", {
    className: `badge badge-${cocktail.ibaCategory}`,
    text: data.label("categories", cocktail.ibaCategory),
  });
}

export const flavorBadge = (text) => el("span", { className: "badge badge-flavor", text });

// 插畫載入失敗時換成杯型圖；杯型圖本身失敗就移除圖片，只留圖框。
// decorative：旁邊已有酒名時 alt 留空，避免重複朗讀。
export function cocktailImage(cocktail, data, { lazy = true, decorative = false } = {}) {
  const { src, alt, type } = cocktail.image ?? {};
  const img = el("img", {
    src: IMAGE_PATH.test(src ?? "") ? assetUrl(src) : null,
    alt: decorative ? "" : alt ?? "",
    width: 800,
    height: 1000,
    loading: lazy ? "lazy" : null,
    decoding: "async",
  });
  img.addEventListener("error", () => {
    if (type === "illustration" && GLASS_SVGS.has(cocktail.glass) && !img.dataset.fallback) {
      img.dataset.fallback = "1";
      img.src = assetUrl(`images/glassware/${cocktail.glass}.svg`);
      if (!decorative) img.alt = `${data.label("glassware", cocktail.glass)}示意圖`;
    } else {
      img.remove();
    }
  });
  if (!img.getAttribute("src")) img.remove();
  return img;
}

function favLabel(cocktail, saved) {
  return `${saved ? "取消收藏" : "收藏"} ${cocktail.nameEn}`;
}

export function syncFavoriteButtons(root = document) {
  const saved = new Set(getFavorites());
  for (const button of root.querySelectorAll("[data-fav-id]")) {
    const pressed = saved.has(button.dataset.favId);
    button.setAttribute("aria-pressed", String(pressed));
    button.setAttribute("aria-label", `${pressed ? "取消收藏" : "收藏"} ${button.dataset.favName}`);
    const text = button.querySelector(".btn-save-text");
    if (text) text.textContent = pressed ? "已收藏" : "收藏";
  }
}

export function favoriteButton(cocktail, { variant = "icon" } = {}) {
  const saved = getFavorites().includes(cocktail.id);
  const button = el("button", {
    type: "button",
    className: variant === "icon" ? "btn-fav" : "btn btn-outline-primary btn-save",
    "aria-pressed": String(saved),
    "aria-label": favLabel(cocktail, saved),
    "data-fav-id": cocktail.id,
    "data-fav-name": cocktail.nameEn,
  });
  button.append(heartIcon(variant === "icon" ? 22 : 20));
  if (variant !== "icon") button.append(el("span", { className: "btn-save-text", text: saved ? "已收藏" : "收藏" }));
  button.addEventListener("click", () => handleFavorite(cocktail));
  return button;
}

function handleFavorite(cocktail) {
  const { saved, persisted, index } = toggleFavorite(cocktail.id);
  syncFavoriteButtons();
  if (!persisted) {
    showToast(
      saved
        ? `已暫時收藏 ${cocktail.nameEn}，但此瀏覽器無法儲存，重新整理可能遺失`
        : `已暫時取消收藏 ${cocktail.nameEn}，但此瀏覽器無法儲存，重新整理可能遺失`,
      { autohide: false },
    );
  } else if (saved) {
    showToast(`已收藏 ${cocktail.nameEn}`);
  } else {
    showToast(`已取消收藏 ${cocktail.nameEn}`, {
      action: {
        label: "復原",
        onClick: () => {
          restoreFavorite(cocktail.id, index);
          syncFavoriteButtons();
        },
      },
    });
  }
}

let currentToast = null;

export function showToast(message, { action = null, autohide = true } = {}) {
  const container = document.querySelector(".toast-container");
  if (!container || !window.bootstrap) return;
  currentToast?.hide();

  const body = el("div", { className: "d-flex align-items-center" }, [
    el("div", { className: "toast-body", text: message }),
  ]);
  const toastEl = el("div", { className: "toast", role: "status", "aria-atomic": "true" }, [body]);
  if (action) {
    const actionButton = el("button", { type: "button", className: "btn btn-toast", text: action.label });
    actionButton.addEventListener("click", () => {
      action.onClick();
      instance.hide();
    });
    body.append(actionButton);
  }
  body.append(
    el("button", {
      type: "button",
      className: "btn-close btn-close-white ms-auto me-1",
      "aria-label": "關閉訊息",
      "data-bs-dismiss": "toast",
    }),
  );
  container.append(toastEl);
  const instance = new window.bootstrap.Toast(toastEl, { autohide, delay: action ? 7000 : 5000 });
  toastEl.addEventListener("hidden.bs.toast", () => {
    toastEl.remove();
    if (currentToast === instance) currentToast = null;
  });
  currentToast = instance;
  instance.show();
}

// row：768px 起改橫式；reason：風味探索的推薦理由節點。
export function renderCard(cocktail, data, { headingLevel = 3, row = false, reason = null } = {}) {
  const tags = el("div", { className: "tags" }, [
    categoryBadge(cocktail, data),
    ...cocktail.bases.map((id) => flavorBadge(data.label("bases", id))),
    ...cocktail.aromas.slice(0, 2).map((id) => flavorBadge(data.label("aromas", id))),
  ]);

  const link = el("a", {
    className: "stretched-link",
    href: cocktailUrl(cocktail.id),
    "aria-label": `看 ${cocktail.nameZh} ${cocktail.nameEn} 的酒譜`,
    text: "看酒譜",
  });

  const article = el("article", { className: row ? "card atlas-card atlas-card-row" : "card atlas-card" }, [
    el("div", { className: "art-frame" }, [cocktailImage(cocktail, data)]),
    el("div", { className: "card-body" }, [
      el("div", {}, [
        el(`h${headingLevel}`, { className: "cocktail-name-en mb-1", lang: "en", text: cocktail.nameEn }),
        el("p", { className: "cocktail-name-zh mb-0", text: cocktail.nameZh }),
      ]),
      tags,
      reason,
      el("div", { className: "card-actions" }, [link, favoriteButton(cocktail)]),
    ]),
  ]);
  return el("div", { className: "col" }, [article]);
}

export function renderCardGrid(cocktails, data, { headingLevel = 3, className = "row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 g-lg-4" } = {}) {
  return el("div", { className }, cocktails.map((c) => renderCard(c, data, { headingLevel })));
}

export function loadingGrid(count = 3, className = "row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3 g-lg-4") {
  const cards = Array.from({ length: count }, () =>
    el("div", { className: "col" }, [
      el("div", { className: "card atlas-card placeholder-glow", "aria-hidden": "true" }, [
        el("div", { className: "art-frame" }),
        el("div", { className: "card-body" }, [
          el("span", { className: "placeholder col-7" }),
          el("span", { className: "placeholder col-4" }),
          el("span", { className: "placeholder col-9 mt-2" }),
        ]),
      ]),
    ]),
  );
  return el("div", { role: "status", "aria-live": "polite" }, [
    el("p", { className: "d-flex align-items-center gap-2 mb-4" }, [
      el("span", { className: "spinner-border spinner-border-sm", "aria-hidden": "true" }),
      el("span", { text: "載入酒款" }),
    ]),
    el("div", { className }, cards),
  ]);
}

export function errorAlert(message, onRetry) {
  const retry = el("button", { type: "button", className: "btn btn-outline-primary", text: "重試" });
  retry.addEventListener("click", onRetry);
  return el("div", { className: "alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-3", role: "alert" }, [
    el("span", { text: message }),
    retry,
  ]);
}

onFavoritesChange(() => syncFavoriteButtons());
