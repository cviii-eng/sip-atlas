// 圖鑑的搜尋、篩選、排序、分頁與網址參數。不操作 DOM。

export const PAGE_SIZE = 12;
export const SORTS = ["az", "za", "featured"];
export const FILTER_GROUPS = ["category", "base", "aroma", "format", "carbonation"];

export const DEFAULT_STATE = Object.freeze({
  q: "",
  category: "",
  base: [],
  aroma: [],
  format: "",
  carbonation: "",
  sort: "az",
  page: 1,
});

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });
const compareId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

export function normalize(text) {
  return String(text ?? "")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/['’‘`´]/g, "")
    .replace(/[-‐‑‒–—―_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// 搜尋詞是去掉前後空白的版本。輸入框內容已對應目前搜尋詞時保持原樣，
// 否則使用者打到一半的空格會被吃掉。
export function inputText(current, query) {
  return current.trim() === query ? current : query;
}

export function matchesQuery(cocktail, query) {
  const terms = normalize(query).split(" ").filter(Boolean);
  if (terms.length === 0) return true;
  const fields = [cocktail.nameZh, cocktail.nameEn, ...(cocktail.aliases ?? [])].map(normalize);
  // 用 includes 比對字串，不把輸入當 regex。
  return terms.every((term) => fields.some((field) => field.includes(term)));
}

function matchesGroup(cocktail, state, group) {
  switch (group) {
    case "category":
      return !state.category || cocktail.ibaCategory === state.category;
    case "base":
      return state.base.length === 0 || state.base.some((id) => cocktail.bases.includes(id));
    case "aroma":
      return state.aroma.length === 0 || state.aroma.some((id) => cocktail.aromas.includes(id));
    case "format":
      return !state.format || cocktail.drinkFormat === state.format;
    case "carbonation":
      return !state.carbonation || cocktail.carbonation === state.carbonation;
    default:
      return true;
  }
}

export function filterCocktails(cocktails, state, ignoreGroup = null) {
  return cocktails.filter(
    (cocktail) =>
      matchesQuery(cocktail, state.q) &&
      FILTER_GROUPS.every((group) => group === ignoreGroup || matchesGroup(cocktail, state, group)),
  );
}

const byNameAsc = (a, b) => collator.compare(a.nameEn, b.nameEn) || compareId(a, b);

export function sortCocktails(cocktails, sort) {
  const list = [...cocktails];
  if (sort === "za") return list.sort((a, b) => collator.compare(b.nameEn, a.nameEn) || compareId(a, b));
  if (sort === "featured") {
    const rank = (c) => (Number.isInteger(c.featuredRank) ? c.featuredRank : Infinity);
    return list.sort((a, b) => rank(a) - rank(b) || byNameAsc(a, b));
  }
  return list.sort(byNameAsc);
}

export function paginate(items, page, size = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(1, page), pageCount);
  return {
    page: current,
    pageCount,
    items: items.slice((current - 1) * size, current * size),
  };
}

// 每組的款數只套用其他組的條件，同組維持 OR。
export function countOptions(cocktails, state, group, values) {
  const pool = filterCocktails(cocktails, state, group);
  const counts = new Map(values.map((value) => [value, 0]));
  for (const cocktail of pool) {
    for (const value of values) {
      const hit =
        group === "category" ? cocktail.ibaCategory === value
        : group === "base" ? cocktail.bases.includes(value)
        : group === "aroma" ? cocktail.aromas.includes(value)
        : group === "format" ? cocktail.drinkFormat === value
        : cocktail.carbonation === value;
      if (hit) counts.set(value, counts.get(value) + 1);
    }
  }
  return { total: pool.length, counts };
}

// allowed：各組合法的 id 集合。不合法的值回到預設。
export function parseState(search, allowed) {
  const params = new URLSearchParams(search);
  const one = (key) => {
    const value = params.get(key) ?? "";
    return allowed[key]?.has(value) ? value : "";
  };
  const many = (key) => [...new Set(params.getAll(key))].filter((value) => allowed[key]?.has(value));
  const sort = params.get("sort");
  const page = Number.parseInt(params.get("page") ?? "", 10);
  return {
    q: (params.get("q") ?? "").trim().slice(0, 100),
    category: one("category"),
    base: many("base"),
    aroma: many("aroma"),
    format: one("format"),
    carbonation: one("carbonation"),
    sort: SORTS.includes(sort) ? sort : DEFAULT_STATE.sort,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export function serializeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category) params.set("category", state.category);
  for (const id of state.base) params.append("base", id);
  for (const id of state.aroma) params.append("aroma", id);
  if (state.format) params.set("format", state.format);
  if (state.carbonation) params.set("carbonation", state.carbonation);
  if (state.sort !== DEFAULT_STATE.sort) params.set("sort", state.sort);
  if (state.page > 1) params.set("page", String(state.page));
  const text = params.toString();
  return text ? `?${text}` : "";
}

export function activeFilterCount(state) {
  return (
    (state.category ? 1 : 0) +
    state.base.length +
    state.aroma.length +
    (state.format ? 1 : 0) +
    (state.carbonation ? 1 : 0)
  );
}

export function buildAllowed(cocktails, categoryIds) {
  const collect = (pick) => new Set(cocktails.flatMap(pick).filter(Boolean));
  return {
    category: new Set(categoryIds),
    base: collect((c) => c.bases),
    aroma: collect((c) => c.aromas),
    format: collect((c) => [c.drinkFormat]),
    carbonation: collect((c) => [c.carbonation]),
  };
}
