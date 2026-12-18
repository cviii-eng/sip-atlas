import { loadData } from "./data.js";
import { cocktailImage, el, errorAlert, loadingGrid, renderCardGrid } from "./cards.js";
import { rankCocktails } from "./recommend.js";

const root = document.getElementById("home-data");
const GRID = "row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 g-lg-4";
const NO_PREFERENCE = { base: null, taste: { sour: null, sweet: null, bitter: null, spirit: null }, aromas: [] };

// 全不拘時 rankCocktails 依精選順序回傳，並排除未校準的酒款。
const featured = (cocktails) => rankCocktails(cocktails, NO_PREFERENCE).primary.map(({ cocktail }) => cocktail);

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
      renderCardGrid(featured(data.cocktails), data, { className: GRID }),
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
