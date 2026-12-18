import { loadData, loadGlossary } from "./data.js";
import {
  categoryBadge, cocktailImage, el, errorAlert, favoriteButton, flavorBadge, icon, renderCardGrid,
} from "./cards.js";
import { termHref } from "./glossary.js";
import { buildAllowed, parseState, serializeState } from "./search.js";

const root = document.getElementById("detail");
const AXES = [
  { key: "sour", label: "酸", color: "--atlas-sour" },
  { key: "sweet", label: "甜", color: "--atlas-sweet" },
  { key: "bitter", label: "苦", color: "--atlas-bitter" },
  { key: "spirit", label: "酒感", color: "--atlas-spirit" },
];
const SCALE = ["幾乎沒有", "輕微", "可辨識", "明顯", "強烈", "主導"];
const ID_PATTERN = /^[a-z0-9-]+$/;
const BACK_ICON = "M19 12H5M11 6l-6 6 6 6";

const safeUrl = (url) => (typeof url === "string" && url.startsWith("https://") ? url : null);

const externalLink = (url, children, className) =>
  el("a", { href: safeUrl(url), target: "_blank", rel: "noopener", className }, children);

// 只接受同站 library.html 的參數，並重新驗證一次。
function libraryHref(data) {
  try {
    const referrer = new URL(document.referrer);
    const library = new URL("library.html", location.href);
    if (referrer.origin === location.origin && referrer.pathname === library.pathname) {
      const allowed = buildAllowed(data.cocktails, data.ids("categories"));
      return `library.html${serializeState(parseState(referrer.search, allowed))}`;
    }
  } catch {
    // 沒有來源頁或網址不合法時回到圖鑑預設
  }
  return "library.html";
}

function topBar(cocktail, backHref) {
  return el("div", { className: "d-flex flex-wrap align-items-center justify-content-between gap-2 py-3 py-lg-4" }, [
    el("nav", { "aria-label": "麵包屑" }, [
      el("ol", { className: "breadcrumb" }, [
        el("li", { className: "breadcrumb-item" }, [el("a", { href: "index.html", text: "首頁" })]),
        el("li", { className: "breadcrumb-item" }, [el("a", { href: backHref, text: "調酒圖鑑" })]),
        el("li", { className: "breadcrumb-item active", "aria-current": "page" }, [
          el("span", { lang: "en", text: cocktail.nameEn }),
        ]),
      ]),
    ]),
    el("a", { className: "btn btn-link", href: backHref }, [icon(BACK_ICON, 18), el("span", { text: "返回圖鑑" })]),
  ]);
}

function head(cocktail, data) {
  return el("header", { className: "d-head" }, [
    el("div", { className: "mb-3" }, [categoryBadge(cocktail, data)]),
    el("h1", { className: "cocktail-name-en detail-en mb-1", lang: "en", text: cocktail.nameEn }),
    el("p", { className: "cocktail-name-zh detail-zh mb-3", text: cocktail.nameZh }),
    el("div", { className: "d-flex flex-wrap gap-2 mb-3" }, [
      ...cocktail.bases.map((id) => flavorBadge(data.label("bases", id))),
      ...cocktail.aromas.map((id) => flavorBadge(data.label("aromas", id))),
    ]),
    el("p", { className: "measure mb-4", text: cocktail.intro }),
    favoriteButton(cocktail, { variant: "save" }),
  ]);
}

function profileRow(axis, value) {
  const id = `p-${axis.key}`;
  const known = Number.isInteger(value);
  const words = known ? SCALE[value] : "待校準";
  const bar = el("div", { className: "progress-bar" });
  bar.style.width = known ? `${value * 20}%` : "0%";
  bar.style.setProperty("--c", `var(${axis.color})`);
  const score = el("span", { className: "profile-score num" });
  if (known) score.append(el("b", { text: String(value) }), ` ${words}`);
  else score.textContent = words;
  return el("div", { className: "profile-row" }, [
    el("span", { id, text: axis.label }),
    el("div", {
      className: "progress", role: "progressbar", "aria-labelledby": id,
      "aria-valuemin": 0, "aria-valuemax": 5, "aria-valuenow": known ? value : null,
      "aria-valuetext": known ? `${value}，${words}` : words,
    }, [bar]),
    score,
  ]);
}

function profile(cocktail) {
  return el("section", { className: "d-profile", "aria-labelledby": "h-profile" }, [
    el("h2", { id: "h-profile", text: "風味輪廓" }),
    cocktail.flavorNote ? el("p", { className: "measure", text: cocktail.flavorNote }) : null,
    ...AXES.map((axis) => profileRow(axis, cocktail.taste?.[axis.key])),
  ]);
}

function linkList(items) {
  const dd = el("dd");
  items.forEach(({ text, href }, index) => {
    if (index > 0) dd.append("、");
    dd.append(href ? el("a", { href, text }) : el("span", { text }));
  });
  return dd;
}

function facts(cocktail, data, glossary) {
  const rows = [];
  const add = (term, items) => {
    if (items.length > 0) rows.push(el("dt", { text: term }), linkList(items));
  };
  const terms = (group, ids) => ids.filter(Boolean).map((id) => ({ text: data.label(group, id), href: termHref(glossary, group, id) }));

  if (cocktail.drinkFormat) {
    add("長短飲", [{ text: data.label("drinkFormats", cocktail.drinkFormat), href: `library.html?format=${encodeURIComponent(cocktail.drinkFormat)}` }]);
  }
  if (cocktail.carbonation) {
    add("氣泡", [{ text: data.label("carbonation", cocktail.carbonation), href: `library.html?carbonation=${encodeURIComponent(cocktail.carbonation)}` }]);
  }
  add("口感", terms("mouthfeel", cocktail.mouthfeel ?? []));
  add("家族", terms("families", cocktail.families ?? []));
  add("杯型", terms("glassware", [cocktail.glass]));
  add("技法", terms("techniques", cocktail.techniques ?? []));
  add("裝飾", [{ text: cocktail.garnish || "無" }]);

  return el("section", { className: "d-facts", "aria-labelledby": "h-facts" }, [
    el("h2", { id: "h-facts", className: "mb-3", text: "飲用型態與口感" }),
    el("dl", { className: "facts" }, rows),
  ]);
}

// ml 照原型顯示英文單位，其餘用字典的中文名。
const unitText = (data, unit) => (unit === "ml" ? "ml" : data.label("units", unit));

function ingredientRow(item, data) {
  const name = el("span", { text: item.name });
  if (item.optional) name.append("（選用）");
  let amount = "";
  if (item.amount !== null && item.amount !== undefined) {
    amount = [item.amount, item.unit ? unitText(data, item.unit) : ""].filter((part) => part !== "").join(" ");
    if (item.note) name.append(`（${item.note}）`);
  } else {
    amount = item.note ?? "";
  }
  return el("li", { className: "list-group-item ing" }, [name, el("span", { className: "amt num", text: amount })]);
}

function allergenLine(cocktail, data) {
  const names = (ids) => (ids ?? []).map((id) => data.label("allergenTypes", id)).join("、");
  const parts = [];
  if (cocktail.allergens?.contains?.length) parts.push(`含有：${names(cocktail.allergens.contains)}`);
  if (cocktail.allergens?.check?.length) parts.push(`可能含有：${names(cocktail.allergens.check)}`);
  return parts.length ? el("p", { className: "small text-muted-ink mt-2 mb-0", text: parts.join("；") }) : null;
}

function recipe(cocktail, data) {
  return el("section", { className: "d-recipe", "aria-labelledby": "h-ing" }, [
    el("h2", { id: "h-ing", text: "材料" }),
    el("ul", { className: "list-group list-group-flush" }, cocktail.ingredients.map((item) => ingredientRow(item, data))),
    allergenLine(cocktail, data),
    el("h2", { id: "h-steps", className: "mt-4", text: "調製方式" }),
    el("ol", { className: "steps measure", "aria-labelledby": "h-steps" }, cocktail.steps.map((step) => el("li", {}, [el("span", { text: step })]))),
  ]);
}

function story(cocktail) {
  const text = cocktail.story?.text?.trim();
  if (!text) return null;
  const sources = (cocktail.story.sources ?? []).filter((s) => safeUrl(s.url));
  return el("section", { className: "col-12 col-lg-7", "aria-labelledby": "h-story" }, [
    el("h2", { id: "h-story", text: "文化與故事" }),
    ...text.split(/\n+/).map((paragraph) => el("p", { className: "measure", text: paragraph })),
    sources.length
      ? el("p", { className: "label-sm mb-0" }, ["出處：", ...sources.map((s) => externalLink(s.url, s.title, "d-block py-1"))])
      : null,
  ]);
}

function sources(cocktail, hasStory) {
  const source = cocktail.recipeSource;
  return el("section", { className: hasStory ? "col-12 col-lg-5" : "col-12", "aria-labelledby": "h-src" }, [
    el("h2", { id: "h-src", text: "資料來源" }),
    safeUrl(source?.url) ? el("p", { className: "mb-1" }, [externalLink(source.url, source.title)]) : null,
    source?.checkedAt ? el("p", { className: "label-sm text-muted-ink mb-0", text: `配方核對日期 ${source.checkedAt}` }) : null,
  ]);
}

function related(cocktail, data) {
  const collator = new Intl.Collator("en", { sensitivity: "base" });
  const overlap = (other) =>
    other.bases.filter((id) => cocktail.bases.includes(id)).length +
    other.aromas.filter((id) => cocktail.aromas.includes(id)).length;
  const picks = data.cocktails
    .filter((other) => other.id !== cocktail.id)
    .map((other) => ({ other, score: overlap(other) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || collator.compare(a.other.nameEn, b.other.nameEn) || (a.other.id < b.other.id ? -1 : 1))
    .slice(0, 3)
    .map(({ other }) => other);
  if (picks.length === 0) return null;
  return el("section", { className: "mt-5 pt-lg-3", "aria-labelledby": "h-rel" }, [
    el("h2", { id: "h-rel", className: "mb-4", text: "你可能也想認識" }),
    renderCardGrid(picks, data, { className: "row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 g-lg-4" }),
  ]);
}

function renderCocktail(cocktail, data, glossary) {
  document.title = `${cocktail.nameEn} ${cocktail.nameZh}｜Sip Atlas`;
  const backHref = libraryHref(data);
  const storySection = story(cocktail);
  root.replaceChildren(
    topBar(cocktail, backHref),
    el("article", {}, [
      el("div", { className: "detail-grid" }, [
        head(cocktail, data),
        el("div", { className: "d-art" }, [
          el("div", { className: "art-frame detail-art" }, [cocktailImage(cocktail, data, { lazy: false })]),
        ]),
        profile(cocktail),
        facts(cocktail, data, glossary),
        recipe(cocktail, data),
      ]),
      el("div", { className: "row g-4 g-lg-5 mt-4" }, [storySection, sources(cocktail, Boolean(storySection))]),
    ]),
    related(cocktail, data),
  );
}

function renderMissing() {
  document.title = "找不到這款酒｜Sip Atlas";
  root.replaceChildren(
    el("div", { className: "page-head" }, [
      el("h1", { className: "mb-4", text: "找不到這款酒" }),
      el("a", { className: "btn btn-primary", href: "library.html", text: "返回調酒圖鑑" }),
    ]),
  );
}

async function start(retry = false) {
  root.replaceChildren(
    el("p", { className: "d-flex align-items-center gap-2 py-5 mb-0", role: "status" }, [
      el("span", { className: "spinner-border spinner-border-sm", "aria-hidden": "true" }),
      el("span", { text: "載入酒款" }),
    ]),
  );
  let data;
  let glossary;
  try {
    [data, glossary] = await Promise.all([loadData(), loadGlossary().catch(() => [])]);
  } catch {
    root.replaceChildren(
      el("div", { className: "page-head" }, [el("h1", { className: "mb-0", text: "酒款詳情" })]),
      errorAlert("酒款資料讀取失敗，請檢查網路後重試。", () => start(true)),
    );
    if (retry) root.querySelector(".alert button").focus();
    return;
  }
  const id = new URLSearchParams(location.search).get("id") ?? "";
  const cocktail = ID_PATTERN.test(id) ? data.byId.get(id) : null;
  if (cocktail) renderCocktail(cocktail, data, glossary);
  else renderMissing();
}

start();
