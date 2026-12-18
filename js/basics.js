import { loadData, loadGlossary } from "./data.js";
import { cocktailImage, cocktailUrl, el, errorAlert } from "./cards.js";

const MAX_DRINKS = 3;
const status = document.getElementById("basics-status");
const toc = document.getElementById("toc");
const sourceSection = document.getElementById("basics-sources");

// 圖鑑有對應篩選的詞條才給連結；零款時不顯示。
function libraryLinks(entry, data) {
  const filter = (param, group, id, matches) => ({
    href: `library.html?${param}=${encodeURIComponent(id)}`,
    label: data.label(group, id),
    count: data.cocktails.filter(matches).length,
  });
  const byFormat = (id) => filter("format", "drinkFormats", id, (c) => c.drinkFormat === id);
  let links = [];
  if (entry.group === "bases") links = [filter("base", "bases", entry.id, (c) => c.bases.includes(entry.id))];
  else if (entry.id === "short-long") links = ["short", "long"].map(byFormat);
  else if (entry.id === "carbonation") links = [filter("carbonation", "carbonation", "sparkling", (c) => c.carbonation === "sparkling")];
  else if (entry.id === "iba-categories") links = data.ids("categories").map((id) => filter("category", "categories", id, (c) => c.ibaCategory === id));
  return links.filter(({ count }) => count > 0).map(({ href, label, count }) =>
    el("p", { className: "mt-2 mb-0" }, [el("a", { href, text: `在圖鑑看${label}（${count} 款）` })]));
}

function drinkList(entry, data) {
  const drinks = entry.relatedCocktailIds.map((id) => data.byId.get(id)).filter(Boolean).slice(0, MAX_DRINKS);
  if (drinks.length === 0) return null;
  return el("ul", { className: "term-drinks", "aria-label": "相關酒款" }, drinks.map((c) =>
    el("li", {}, [
      el("a", { href: cocktailUrl(c.id) }, [
        cocktailImage(c, data, { decorative: true }),
        el("span", { lang: "en", text: c.nameEn }),
      ]),
    ])));
}

function termItem(entry, data, open) {
  const button = `b-${entry.id}`;
  const panel = `p-${entry.id}`;
  return el("div", { className: "accordion-item", id: entry.id }, [
    el("h3", { className: "accordion-header" }, [
      el("button", {
        type: "button", id: button, className: open ? "accordion-button" : "accordion-button collapsed",
        "aria-expanded": String(open), "aria-controls": panel, "data-bs-toggle": "collapse", "data-bs-target": `#${panel}`,
      }, [
        el("span", { className: "term-zh", text: entry.nameZh }),
        el("span", { className: "term-en", lang: "en", text: entry.nameEn }),
      ]),
    ]),
    el("div", {
      id: panel, className: open ? "accordion-collapse collapse show" : "accordion-collapse collapse",
      role: "region", "aria-labelledby": button,
    }, [
      el("div", { className: "accordion-body term-body" }, [
        el("div", {}, [el("p", { className: "measure mb-0", text: entry.summary }), ...libraryLinks(entry, data)]),
        drinkList(entry, data),
      ]),
    ]),
  ]);
}

function renderSources(entries) {
  const sources = new Map();
  for (const source of entries.flatMap((entry) => entry.sources)) {
    if (source.url.startsWith("https://")) sources.set(source.url, source);
  }
  sourceSection.querySelector("ul").replaceChildren(...[...sources.values()].map(({ url, title }) =>
    el("li", {}, [el("a", { href: url, target: "_blank", rel: "noopener", text: title })])));
  sourceSection.hidden = sources.size === 0;
}

// 章節錨點展開該章第一條，詞條錨點展開該條。
function expand(id) {
  const target = id ? document.getElementById(id) : null;
  if (!target?.closest(".basics-chapter")) return null;
  const item = target.matches(".accordion-item") ? target : target.querySelector(".accordion-item");
  const panel = item?.querySelector(".accordion-collapse");
  if (panel) window.bootstrap.Collapse.getOrCreateInstance(panel, { toggle: false }).show();
  return target;
}

// 詞條是載入後才插入，瀏覽器原本的錨點捲動位置已經不對，所以重新捲一次。
function revealHash() {
  expand(location.hash.slice(1))?.scrollIntoView();
}

function markCurrent() {
  const links = [...toc.querySelectorAll(".nav-link")];
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  let current = sections.findLastIndex((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.3);
  if (atBottom) current = sections.length - 1;
  links.forEach((link, index) => {
    const active = index === Math.max(0, current);
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

async function start(retry = false) {
  status.replaceChildren(el("p", { className: "d-flex align-items-center gap-2", role: "status" }, [
    el("span", { className: "spinner-border spinner-border-sm", "aria-hidden": "true" }),
    el("span", { text: "載入詞條" }),
  ]));
  try {
    const [data, entries] = await Promise.all([loadData(), loadGlossary()]);
    for (const list of document.querySelectorAll("[data-group]")) {
      const group = entries.filter((entry) => entry.group === list.dataset.group);
      list.replaceChildren(...group.map((entry, index) => termItem(entry, data, index === 0)));
    }
    renderSources(entries);
    status.replaceChildren();
  } catch {
    status.replaceChildren(el("div", { className: "mb-5" }, [
      errorAlert("詞條資料讀取失敗，請檢查網路後重試。", () => start(true)),
    ]));
    if (retry) status.querySelector(".alert button").focus();
  }
  if (!retry) revealHash();
  markCurrent();
}

window.addEventListener("hashchange", revealHash);
window.addEventListener("scroll", markCurrent, { passive: true });
window.addEventListener("resize", markCurrent);
// 網址已是同一個錨點時不會觸發 hashchange。
toc.addEventListener("click", (event) => expand(event.target.closest("a")?.hash.slice(1)));
start();
