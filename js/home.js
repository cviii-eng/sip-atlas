import { loadData } from "./data.js";
import { cocktailImage, cocktailUrl, el, errorAlert, icon, loadingGrid } from "./cards.js";
import { sortCocktails } from "./search.js";

const root = document.getElementById("home-data");
const GRID = "row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 g-lg-4";
const CAROUSEL_ID = "featured";

const featured = (cocktails) => sortCocktails(cocktails.filter((c) => Number.isInteger(c.featuredRank)), "featured");

function categoryEntry(category, data) {
  const drinks = data.cocktails.filter((c) => c.ibaCategory === category.id);
  if (drinks.length === 0) return null;
  return el("div", { className: "col" }, [
    el("article", { className: "cat-entry" }, [
      el("div", { className: "cat-strip", "aria-hidden": "true" },
        drinks.slice(0, 3).map((c) => cocktailImage(c, data, { decorative: true }))),
      el("div", { className: "cat-body" }, [
        el("div", {}, [
          el("h3", { className: "mb-0" }, [
            el("a", { className: "stretched-link", href: `library.html?category=${encodeURIComponent(category.id)}`, text: category.labelZh }),
          ]),
          el("p", { className: "cat-en mb-0", lang: "en", text: category.labelEn }),
        ]),
        el("span", { className: "num text-muted-ink text-nowrap", text: `${drinks.length} 款` }),
      ]),
    ]),
  ]);
}

function slide(cocktail, index, total, data) {
  return el("div", {
    className: index === 0 ? "carousel-item active" : "carousel-item",
    role: "group", "aria-label": `第 ${index + 1} 款，共 ${total} 款`,
  }, [
    el("article", { className: "feature-slide" }, [
      el("div", { className: "art-frame" }, [cocktailImage(cocktail, data)]),
      el("div", { className: "feature-body" }, [
        el("div", {}, [
          el("h3", { className: "cocktail-name-en feature-en mb-1", lang: "en", text: cocktail.nameEn }),
          el("p", { className: "cocktail-name-zh mb-0", text: cocktail.nameZh }),
        ]),
        el("p", { className: "mb-0", text: cocktail.intro }),
        el("a", {
          className: "btn btn-outline-primary", href: cocktailUrl(cocktail.id),
          "aria-label": `看 ${cocktail.nameZh} ${cocktail.nameEn} 的酒譜`, text: "看酒譜",
        }),
      ]),
    ]),
  ]);
}

function carouselButton(direction, label, path) {
  return el("button", {
    type: "button", className: "btn btn-outline-primary feature-step", "aria-label": label,
    "data-bs-target": `#${CAROUSEL_ID}`, "data-bs-slide": direction,
  }, [icon(path)]);
}

function renderCarousel(cocktails, data) {
  const carousel = el("div", { id: CAROUSEL_ID, className: "carousel slide", "data-bs-interval": "false" }, [
    el("div", { className: "carousel-inner", "aria-live": "polite" },
      cocktails.map((c, index) => slide(c, index, cocktails.length, data))),
    el("div", { className: "feature-controls" }, [
      carouselButton("prev", "上一款", "M15 5l-7 7 7 7"),
      el("div", { className: "carousel-indicators" }, cocktails.map((c, index) => el("button", {
        type: "button", className: index === 0 ? "active" : null, "aria-current": index === 0 ? "true" : null,
        "aria-label": `第 ${index + 1} 款 ${c.nameEn}`,
        "data-bs-target": `#${CAROUSEL_ID}`, "data-bs-slide-to": index,
      }))),
      carouselButton("next", "下一款", "M9 5l7 7-7 7"),
    ]),
  ]);
  // 內容是載入後才插入，要先建立實例才能左右滑。
  window.bootstrap.Carousel.getOrCreateInstance(carousel, { interval: false, ride: false, touch: true });
  return carousel;
}

function render(data) {
  root.replaceChildren(
    el("section", { className: "home-section", "aria-labelledby": "home-cats" }, [
      el("h2", { id: "home-cats", className: "mb-4", text: "IBA 分類" }),
      el("div", { className: "row row-cols-1 row-cols-lg-3 g-3 g-lg-4" },
        data.taxonomy.categories.map((category) => categoryEntry(category, data))),
    ]),
    el("section", { className: "home-section", "aria-labelledby": "home-feat" }, [
      el("div", { className: "d-flex flex-wrap align-items-baseline justify-content-between gap-2 mb-4" }, [
        el("h2", { id: "home-feat", className: "mb-0", text: "精選酒款" }),
        el("a", { className: "d-inline-block py-2", href: "library.html", text: `看全部 ${data.cocktails.length} 款` }),
      ]),
      renderCarousel(featured(data.cocktails), data),
    ]),
  );
}

async function start(retry = false) {
  root.replaceChildren(el("div", { className: "home-section" }, [loadingGrid(3, GRID)]));
  try {
    render(await loadData());
  } catch {
    root.replaceChildren(el("div", { className: "home-section" }, [
      errorAlert("酒款資料讀取失敗，請檢查網路後重試。", () => start(true)),
    ]));
    if (retry) root.querySelector(".alert button").focus();
  }
}

start();
