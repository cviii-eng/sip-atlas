import { loadData } from "./data.js";
import { el, errorAlert, icon, renderCard } from "./cards.js";
import { FINDER_KEY, parseFinderState, shouldRestore } from "./finder-state.js";
import { TASTE_AXES, getAromaCounts, rankCocktails } from "./recommend.js";

const AXES = {
  sour: { label: "酸", min: "幾乎沒有", max: "很明顯" },
  sweet: { label: "甜", min: "低甜／偏乾", max: "很明顯" },
  bitter: { label: "苦", min: "幾乎沒有", max: "很明顯" },
  spirit: { label: "酒感", min: "輕柔", max: "濃烈" },
};
const START_VALUE = 3;
const CHECK_ICON = "M4 12.5l5.5 5.5L20 6.5";
const CHEVRON_ICON = "m6 9 6 6 6-6";
const CHEVRON_UP_ICON = "m6 15 6-6 6 6";

const $ = (id) => document.getElementById(id);
const ui = {
  layout: $("finder-layout"), error: $("finder-error"), form: $("finder-form"), fields: $("finder-fields"),
  base: $("base"), axes: $("axes"), aromas: $("aromas"), aromaNote: $("aroma-note"), reset: $("reset"),
  title: $("result-title"), dirty: $("dirty"), announce: $("announce"), results: $("results"),
};

let data = null;
let aromaIds = []; // 已發佈、可推薦的酒款用到的香氣
let submitted = null; // 送出時的偏好快照，null 表示還沒有結果

// ---------- 表單 ----------

function buildAxis(axis) {
  const { label, min, max } = AXES[axis];
  const row = el("div", { className: "axis", "data-axis": axis }, [
    el("div", { className: "axis-head" }, [
      el("label", { className: "form-label mb-0", for: `axis-${axis}`, text: label }),
      // 數值已由滑桿的 aria-valuetext 讀出，避免 output 再播報一次。
      el("output", { className: "axis-value num", for: `axis-${axis}`, "aria-live": "off" }),
    ]),
    el("input", {
      type: "range", className: "form-range", id: `axis-${axis}`,
      min: 0, max: 5, step: 1, value: START_VALUE, style: `--c: var(--atlas-${axis})`,
    }),
    el("div", { className: "axis-ends" }, [
      el("span", { text: `0 ${min}` }),
      el("span", { text: `5 ${max}` }),
    ]),
    el("div", { className: "form-check" }, [
      el("input", { type: "checkbox", className: "form-check-input", id: `any-${axis}` }),
      el("label", { className: "form-check-label", for: `any-${axis}` }, [
        el("span", {}, [el("span", { className: "visually-hidden", text: label }), "不拘"]),
      ]),
    ]),
  ]);

  const range = row.querySelector("input[type=range]");
  const any = row.querySelector("input[type=checkbox]");
  const useValue = () => setAxis(axis, Number(range.value));
  let beforePress = null;
  range.addEventListener("input", useValue);
  // 手指一碰到軌道瀏覽器就會改值；若接著變成捲動頁面（pointercancel），還原成按下前的狀態。
  range.addEventListener("pointerdown", () => {
    beforePress = any.checked ? null : Number(range.value);
  });
  range.addEventListener("pointercancel", () => {
    setAxis(axis, beforePress);
    onPreferenceChange();
  });
  // 點在原本的位置不會觸發 input。
  range.addEventListener("pointerup", (event) => {
    if (event.button === 0 && any.checked) {
      useValue();
      onPreferenceChange();
    }
  });
  any.addEventListener("change", () => setAxis(axis, any.checked ? null : START_VALUE));
  return row;
}

function setAxis(axis, value) {
  const row = ui.axes.querySelector(`[data-axis="${axis}"]`);
  const range = row.querySelector("input[type=range]");
  const isAny = value === null;
  const position = value ?? START_VALUE;
  const text = isAny ? "不拘" : String(value);
  range.value = String(position);
  range.style.setProperty("--v", String(position / 5));
  range.setAttribute("aria-valuetext", text);
  row.querySelector("input[type=checkbox]").checked = isAny;
  row.querySelector("output").textContent = text;
  row.classList.toggle("is-any", isAny);
}

function buildBases() {
  const options = data.ids("bases")
    .map((id) => ({ id, count: rankCocktails(data.cocktails, { base: id }).candidateCount }))
    .filter(({ count }) => count > 0)
    .map(({ id, count }) => el("option", { value: id, text: `${data.label("bases", id)}（${count} 款）` }));
  ui.base.append(...options);
}

function buildAromas() {
  const counts = getAromaCounts(data.cocktails, null, data.ids("aromas"));
  aromaIds = data.ids("aromas").filter((id) => counts[id] > 0);
  ui.aromas.replaceChildren(
    ...aromaIds.flatMap((id) => [
      el("input", { type: "checkbox", className: "btn-check", id: `aroma-${id}`, value: id, autocomplete: "off" }),
      el("label", { className: "btn btn-aroma", for: `aroma-${id}` }, [
        icon(CHECK_ICON, 14, 3),
        el("span", { text: data.label("aromas", id) }),
        el("span", { className: "n num" }),
      ]),
    ]),
  );
}

function readPreference() {
  const taste = Object.fromEntries(
    TASTE_AXES.map((axis) => [axis, $(`any-${axis}`).checked ? null : Number($(`axis-${axis}`).value)]),
  );
  const aromas = [...ui.aromas.querySelectorAll("input:checked")].map((input) => input.value);
  return { base: ui.base.value || null, taste, aromas };
}

const aromaNames = (ids) => ids.map((id) => data.label("aromas", id)).join("、");

function updateAromaCounts({ base, aromas }) {
  const counts = getAromaCounts(data.cocktails, base, aromaIds);
  for (const id of aromaIds) {
    const label = ui.aromas.querySelector(`label[for="aroma-${id}"]`);
    label.querySelector(".n").textContent = `${counts[id]} 款`;
    label.classList.toggle("zero", counts[id] === 0);
  }
  const empty = aromas.filter((id) => counts[id] === 0);
  ui.aromaNote.textContent = empty.length > 0
    ? `${data.label("bases", base)}目前沒有${aromaNames(empty)}香氣的酒款。`
    : "";
}

// 存不了時只是無法還原，不影響推薦。
function saveState(preference = readPreference()) {
  const tiesOpen = $("ties")?.classList.contains("show") ?? false;
  try {
    window.sessionStorage.setItem(FINDER_KEY, JSON.stringify({ current: preference, submitted, tiesOpen, scrollY: window.scrollY }));
  } catch {}
}

function readSavedState() {
  const [navigation] = performance.getEntriesByType("navigation");
  if (!shouldRestore(navigation?.type, document.referrer, location.href)) return null;
  try {
    const saved = parseFinderState(window.sessionStorage.getItem(FINDER_KEY), {
      bases: [...ui.base.options].map((option) => option.value).filter(Boolean),
      aromas: aromaIds,
    });
    // 從導覽列進來是新的瀏覽，停在頁首。
    return saved && navigation?.type === "navigate" ? { ...saved, scrollY: 0 } : saved;
  } catch {
    return null;
  }
}

function applyPreference({ base, taste, aromas }) {
  ui.base.value = base ?? "";
  for (const axis of TASTE_AXES) setAxis(axis, taste[axis]);
  for (const input of ui.aromas.querySelectorAll("input")) input.checked = aromas.includes(input.value);
}

function restoreState(saved) {
  applyPreference(saved.current);
  if (saved.submitted) {
    submitted = saved.submitted;
    renderResult(rankCocktails(data.cocktails, submitted), submitted, saved.tiesOpen);
  }
  onPreferenceChange();
}

function onPreferenceChange() {
  const preference = readPreference();
  saveState(preference);
  updateAromaCounts(preference);
  const isDirty = submitted !== null && JSON.stringify(preference) !== JSON.stringify(submitted);
  if (isDirty === ui.dirty.hasChildNodes()) return;
  ui.dirty.replaceChildren(
    ...(isDirty ? [el("p", { className: "alert alert-info mb-4", text: "偏好已變更，按「看推薦」更新。" })] : []),
  );
}

// ---------- 結果 ----------

function buildReason(item) {
  const parts = item.differences.map(({ axis, actual, delta }) => {
    const gap = delta === 0 ? "符合" : `${delta < 0 ? "低" : "高"} ${Math.abs(delta)} 格`;
    return `${AXES[axis].label} ${actual}（${gap}）`;
  });
  if (item.matchedAromas.length > 0) parts.push(`${aromaNames(item.matchedAromas)}符合`);
  if (item.missingAromas.length > 0) parts.push(`未命中${aromaNames(item.missingAromas)}`);
  if (parts.length === 0) return null;
  // 每項各自一個 span，換行只發生在項目之間。
  return el("p", { className: "match num" }, parts.map((text, index) =>
    el("span", { text: index < parts.length - 1 ? `${text}・` : text }),
  ));
}

function buildCards(items, className = "") {
  return el("div", { className: `d-grid gap-3 gap-lg-4 ${className}`.trim() },
    items.map((item) => renderCard(item.cocktail, data, { row: true, reason: buildReason(item) })));
}

function buildTies(items, open) {
  const text = el("span", { text: open ? "收合" : "展開全部" });
  const toggle = el("button", {
    type: "button", className: "btn btn-outline-primary", "aria-expanded": String(open), "aria-controls": "ties",
    "data-bs-toggle": "collapse", "data-bs-target": "#ties",
  }, [text, icon(CHEVRON_ICON, 16, 2)]);
  const collapse = el("button", {
    type: "button", className: "btn btn-outline-primary", "aria-expanded": String(open), "aria-controls": "ties",
    "data-bs-toggle": "collapse", "data-bs-target": "#ties",
  }, [el("span", { text: "收合" }), icon(CHEVRON_UP_ICON, 16, 2)]);
  // 收合後這個按鈕會消失，先把焦點與畫面帶回清單上方。
  collapse.addEventListener("click", () => {
    toggle.focus({ preventScroll: true });
    toggle.scrollIntoView({ block: "center", behavior: "instant" });
  });
  const panel = el("div", { id: "ties", className: open ? "collapse show" : "collapse" }, [
    buildCards(items, "pt-4"),
    el("div", { className: "d-flex justify-content-end pt-4" }, [collapse]),
  ]);
  panel.addEventListener("show.bs.collapse", () => { text.textContent = "收合"; });
  panel.addEventListener("hide.bs.collapse", () => { text.textContent = "展開全部"; });
  for (const name of ["shown", "hidden"]) panel.addEventListener(`${name}.bs.collapse`, () => saveState());
  return [
    el("div", { className: "tie-bar mt-4" }, [
      el("span", {}, ["另有 ", el("b", { className: "num", text: String(items.length) }), " 款同樣接近"]),
      toggle,
    ]),
    panel,
  ];
}

function recoverButton(text, clear, primary) {
  const button = el("button", {
    type: "button", className: `btn ${primary ? "btn-primary" : "btn-outline-primary"}`, text,
  });
  button.addEventListener("click", () => {
    clear();
    submit();
  });
  return button;
}

function buildEmpty(mode, { base, aromas }) {
  const clearBase = () => { ui.base.value = ""; };
  const clearAromas = () => {
    for (const input of ui.aromas.querySelectorAll("input:checked")) input.checked = false;
  };
  const baseName = base ? data.label("bases", base) : "";
  const isAroma = mode === "no-aroma-matches";
  const message = isAroma
    ? `${baseName}目前沒有${aromaNames(aromas)}香氣的酒款。`
    : `目前沒有可推薦的${baseName}酒款。`;
  const buttons = [
    isAroma && recoverButton("清除香氣，重新推薦", clearAromas, true),
    base && recoverButton("改為不限基酒", clearBase, !isAroma),
  ].filter(Boolean);
  return {
    message,
    node: el("div", { className: "empty" }, [
      el("p", { className: buttons.length > 0 ? "mb-4" : "mb-0", text: message }),
      buttons.length > 0 && el("div", { className: "d-flex flex-wrap gap-2" }, buttons),
    ]),
  };
}

function renderResult(result, preference, tiesOpen = false) {
  if (result.primary.length === 0) {
    const { message, node } = buildEmpty(result.mode, preference);
    ui.title.textContent = "沒有符合的酒款";
    ui.announce.textContent = message;
    ui.results.replaceChildren(node);
    return;
  }
  ui.title.textContent = result.mode === "featured" ? "本站精選" : `最接近的 ${result.primary.length} 款`;
  const names = result.primary.map((item) => item.cocktail.nameEn).join("、");
  const ties = result.boundaryTies;
  ui.announce.textContent = ties.length > 0 ? `${names}。另有 ${ties.length} 款同樣接近` : names;
  ui.results.replaceChildren(buildCards(result.primary), ...(ties.length > 0 ? buildTies(ties, tiesOpen) : []));
}

function renderInitial() {
  submitted = null;
  ui.title.textContent = "推薦結果";
  ui.announce.textContent = "";
  ui.results.replaceChildren(el("p", { className: "mb-0", text: "按「看推薦」後，結果會列在這裡。" }));
}

function submit() {
  submitted = readPreference();
  renderResult(rankCocktails(data.cocktails, submitted), submitted);
  onPreferenceChange();
  ui.title.focus({ preventScroll: true });
  const { top } = ui.title.getBoundingClientRect();
  if (top < 0 || top > window.innerHeight / 2) ui.title.scrollIntoView({ block: "start" });
}

function reset() {
  applyPreference({ base: null, taste: Object.fromEntries(TASTE_AXES.map((axis) => [axis, null])), aromas: [] });
  renderInitial();
  onPreferenceChange();
}

// ---------- 載入 ----------

function bindEvents() {
  ui.form.addEventListener("input", onPreferenceChange);
  ui.form.addEventListener("submit", (event) => {
    event.preventDefault();
    submit();
  });
  ui.reset.addEventListener("click", reset);
}

async function start(retry = false) {
  ui.error.replaceChildren();
  ui.layout.hidden = false;
  ui.results.replaceChildren(
    el("p", { className: "d-flex align-items-center gap-2 mb-0", role: "status" }, [
      el("span", { className: "spinner-border spinner-border-sm", "aria-hidden": "true" }),
      el("span", { text: "載入酒款" }),
    ]),
  );
  try {
    data = await loadData();
  } catch {
    ui.layout.hidden = true;
    ui.error.replaceChildren(errorAlert("酒款資料讀取失敗，請檢查網路後重試。", () => start(true)));
    if (retry) ui.error.querySelector("button").focus();
    return;
  }
  buildBases();
  buildAromas();
  bindEvents();
  const saved = readSavedState();
  reset();
  if (saved) restoreState(saved);
  ui.fields.disabled = false;
  // 瀏覽器還原捲動時結果還沒出現，位置會被截短，所以自己捲一次。
  if (saved?.scrollY) window.scrollTo({ top: saved.scrollY, behavior: "instant" });
  window.addEventListener("pagehide", () => saveState());
  if (retry) ui.title.focus();
}

ui.axes.append(...TASTE_AXES.map(buildAxis));
for (const axis of TASTE_AXES) setAxis(axis, null);
start();
