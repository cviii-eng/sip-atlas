import { loadData } from "./data.js";
import { el, errorAlert, icon, loadingGrid, renderCardGrid } from "./cards.js";
import {
  DEFAULT_STATE, activeFilterCount, buildAllowed, countOptions, filterCocktails, inputText,
  paginate, parseState, serializeState, sortCocktails,
} from "./search.js";

const GROUPS = [
  { key: "category", legend: "IBA 分類", type: "radio", dict: "categories", all: "全部" },
  { key: "base", legend: "主要基酒", type: "checkbox", dict: "bases" },
  { key: "aroma", legend: "香氣", type: "checkbox", dict: "aromas" },
  { key: "format", legend: "長短飲", type: "radio", dict: "drinkFormats", all: "不限" },
  { key: "carbonation", legend: "氣泡", type: "radio", dict: "carbonation", all: "不限" },
];
const SEARCH_DELAY = 200;
const CLOSE_ICON = "M6 6l12 12M18 6 6 18";

const $ = (id) => document.getElementById(id);
const ui = {
  q: $("q"), qClear: $("q-clear"), sort: $("sort"), filterBody: $("filter-body"),
  layout: $("library-layout"), error: $("library-error"), count: $("result-count"),
  chips: $("chips"), results: $("results"), pager: $("pager"), listTitle: $("list-title"),
  openText: $("filters-open-text"), done: $("filters-done"), clearFilters: $("filters-clear"),
};

let data = null;
let allowed = null;
let options = {}; // 各組顯示的選項 id
let state = { ...DEFAULT_STATE };
let searchTimer = null;

const label = (group, value) => data.label(GROUPS.find((g) => g.key === group).dict, value);

// 停止輸入前就改其他條件時，帶上還沒套用的搜尋文字。
const currentQuery = () => (searchTimer === null ? state.q : ui.q.value.trim());

function stopSearchTimer() {
  clearTimeout(searchTimer);
  searchTimer = null;
}

function cloneState(overrides = {}) {
  return { ...state, q: currentQuery(), base: [...state.base], aroma: [...state.aroma], ...overrides };
}

function writeUrl(mode) {
  const url = `${location.pathname}${serializeState(state)}`;
  if (`${location.pathname}${location.search}` === url) return;
  history[mode === "push" ? "pushState" : "replaceState"](null, "", url);
}

function commit(next, mode = "push") {
  stopSearchTimer();
  state = next;
  writeUrl(mode);
  render();
}

// ---------- 篩選 ----------

function buildFilters() {
  ui.filterBody.replaceChildren(
    ...GROUPS.map((group) => {
      const values = options[group.key];
      const items = group.type === "radio" ? ["", ...values] : values;
      return el("fieldset", { className: "filter-group" }, [
        el("legend", { className: "form-legend", text: group.legend }),
        ...items.map((value) => {
          const id = `${group.key}-${value || "all"}`;
          return el("div", { className: "form-check", "data-group": group.key, "data-value": value }, [
            el("input", { className: "form-check-input", type: group.type, name: group.key, id, value }),
            el("label", { className: "form-check-label", for: id }, [
              el("span", { text: value ? label(group.key, value) : group.all }),
              el("span", { className: "n num" }),
            ]),
          ]);
        }),
      ]);
    }),
  );
}

function readFilters() {
  const next = cloneState({ page: 1 });
  for (const group of GROUPS) {
    const checked = [...ui.filterBody.querySelectorAll(`input[name="${group.key}"]:checked`)].map((i) => i.value);
    next[group.key] = group.type === "radio" ? (checked[0] ?? "") : checked;
  }
  return next;
}

function syncControls() {
  const text = inputText(ui.q.value, state.q);
  if (ui.q.value !== text) ui.q.value = text;
  ui.qClear.disabled = ui.q.value === "";
  ui.sort.value = state.sort;
  for (const input of ui.filterBody.querySelectorAll("input")) {
    const current = state[input.name];
    input.checked = Array.isArray(current) ? current.includes(input.value) : current === input.value;
  }
}

function updateCounts() {
  for (const group of GROUPS) {
    const { total, counts } = countOptions(data.cocktails, state, group.key, options[group.key]);
    for (const row of ui.filterBody.querySelectorAll(`[data-group="${group.key}"]`)) {
      const value = row.dataset.value;
      const n = value ? counts.get(value) : total;
      row.querySelector(".n").textContent = String(n);
      row.classList.toggle("zero", n === 0);
    }
  }
}

// ---------- 已選條件 ----------

function activeConditions() {
  const list = [];
  if (state.q) list.push({ text: `搜尋「${state.q}」`, remove: () => cloneState({ q: "", page: 1 }) });
  if (state.category) list.push({ text: label("category", state.category), remove: () => cloneState({ category: "", page: 1 }) });
  for (const key of ["base", "aroma"]) {
    for (const value of state[key]) {
      list.push({ text: label(key, value), remove: () => cloneState({ [key]: state[key].filter((v) => v !== value), page: 1 }) });
    }
  }
  for (const key of ["format", "carbonation"]) {
    if (state[key]) list.push({ text: label(key, state[key]), remove: () => cloneState({ [key]: "", page: 1 }) });
  }
  return list;
}

const clearedState = () => ({ ...DEFAULT_STATE, base: [], aroma: [], sort: state.sort });

function renderChips(conditions) {
  ui.chips.hidden = conditions.length === 0;
  ui.chips.replaceChildren(
    ...conditions.map((condition, index) => {
      const chip = el("button", { type: "button", className: "btn chip", "aria-label": `移除條件 ${condition.text}` }, [
        el("span", { text: condition.text }),
        icon(CLOSE_ICON, 16, 2),
      ]);
      chip.addEventListener("click", () => {
        commit(condition.remove());
        const chips = ui.chips.querySelectorAll(".chip");
        (chips[Math.min(index, chips.length - 1)] ?? ui.listTitle).focus();
      });
      return chip;
    }),
  );
  if (conditions.length > 0) {
    const clearAll = el("button", { type: "button", className: "btn btn-link", text: "清除全部" });
    clearAll.addEventListener("click", () => {
      commit(clearedState());
      ui.listTitle.focus();
    });
    ui.chips.append(clearAll);
  }
}

// ---------- 結果 ----------

function renderEmpty() {
  const clear = el("button", { type: "button", className: "btn btn-primary", text: "清除全部條件" });
  clear.addEventListener("click", () => {
    commit(clearedState());
    ui.listTitle.focus();
  });
  return el("div", { className: "empty" }, [
    el("h3", { className: "h2 mb-3", text: "找不到符合的酒款" }),
    clear,
  ]);
}

function pageButton(text, page, { label: aria, current = false, disabled = false }) {
  const button = el("button", {
    type: "button", className: "page-link num", text, "aria-label": aria,
    "aria-current": current ? "page" : null, disabled,
  });
  if (!disabled && !current) {
    button.addEventListener("click", () => {
      commit(cloneState({ page }));
      ui.listTitle.focus({ preventScroll: true });
      ui.listTitle.closest("section").scrollIntoView({ block: "start" });
    });
  }
  const classes = ["page-item", current && "active", disabled && "disabled"].filter(Boolean).join(" ");
  return el("li", { className: classes }, [button]);
}

function renderPager(page, pageCount, total) {
  ui.pager.hidden = total === 0;
  if (total === 0) return;
  const items = [pageButton("上一頁", page - 1, { label: "上一頁", disabled: page === 1 })];
  for (let n = 1; n <= pageCount; n += 1) {
    items.push(pageButton(String(n), n, { label: `第 ${n} 頁`, current: n === page }));
  }
  items.push(pageButton("下一頁", page + 1, { label: "下一頁", disabled: page === pageCount }));
  ui.pager.querySelector(".pagination").replaceChildren(...items);
}

function render({ fromHistory = false } = {}) {
  const filtered = sortCocktails(filterCocktails(data.cocktails, state), state.sort);
  const { page, pageCount, items } = paginate(filtered, state.page);
  if (page !== state.page) {
    state = cloneState({ page });
    if (!fromHistory) writeUrl("replace");
  }

  syncControls();
  updateCounts();

  ui.count.replaceChildren("共 ", el("b", { className: "num", text: String(filtered.length) }), " 款");
  const n = activeFilterCount(state);
  ui.openText.textContent = n > 0 ? `篩選（${n}）` : "篩選";
  ui.done.textContent = `看 ${filtered.length} 款結果`;

  const conditions = activeConditions();
  renderChips(conditions);
  ui.results.replaceChildren(
    filtered.length === 0 ? renderEmpty() : renderCardGrid(items, data, { headingLevel: 3 }),
  );
  renderPager(page, pageCount, filtered.length);
}

// ---------- 事件 ----------

function bindEvents() {
  ui.filterBody.addEventListener("change", () => commit(readFilters()));
  ui.clearFilters.addEventListener("click", () => commit(cloneState({ ...clearedState(), q: currentQuery() })));
  ui.sort.addEventListener("change", () => commit(cloneState({ sort: ui.sort.value, page: 1 })));

  const applySearch = (mode) => {
    stopSearchTimer();
    const q = ui.q.value.trim();
    if (q !== state.q) commit(cloneState({ q, page: 1 }), mode);
  };
  ui.q.addEventListener("input", () => {
    ui.qClear.disabled = ui.q.value === "";
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => applySearch("replace"), SEARCH_DELAY);
  });
  ui.q.addEventListener("keydown", (event) => {
    if (event.key === "Enter") applySearch("push");
  });
  ui.qClear.addEventListener("click", () => {
    ui.q.value = "";
    ui.qClear.disabled = true;
    applySearch("push");
    ui.q.focus();
  });

  window.addEventListener("popstate", () => {
    stopSearchTimer();
    state = parseState(location.search, allowed);
    render({ fromHistory: true });
  });
}

// ---------- 載入 ----------

async function start(retry = false) {
  ui.error.replaceChildren();
  ui.layout.hidden = false;
  ui.results.replaceChildren(loadingGrid());
  try {
    data = await loadData();
  } catch {
    ui.layout.hidden = true;
    ui.error.replaceChildren(errorAlert("酒款資料讀取失敗，請檢查網路後重試。", () => start(true)));
    if (retry) ui.error.querySelector("button").focus();
    return;
  }
  allowed = buildAllowed(data.cocktails, data.ids("categories"));
  options = Object.fromEntries(
    GROUPS.map((g) => [g.key, data.ids(g.dict).filter((id) => allowed[g.key].has(id))]),
  );
  options.category = data.ids("categories");
  buildFilters();
  state = parseState(location.search, allowed);
  writeUrl("replace");
  bindEvents();
  render();
}

start();
