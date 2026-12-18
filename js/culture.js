import { loadCulture, loadData } from "./data.js";
import { cocktailImage, cocktailUrl, el, errorAlert, icon } from "./cards.js";

const ui = Object.fromEntries([
  ["status", "culture-status"], ["content", "culture-content"], ["player", "player"], ["info", "video-info"],
  ["categories", "video-categories"], ["toggle", "playlist-toggle"], ["toggleText", "playlist-toggle-text"],
  ["panel", "playlist-panel"], ["playlist", "playlist"], ["mapStatus", "map-status"], ["map", "map"], ["origins", "origin-list"],
  ["sources", "origin-sources"], ["videoTab", "tab-videos"], ["mapTab", "tab-origins"],
].map(([key, id]) => [key, document.getElementById(id)]));

let data;
let origins = [];
let videos = [];
let current = null;
let map = null;

// ---------- 影片 ----------

function playVideo({ youtubeId, cocktail }) {
  const frame = el("iframe", {
    src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`,
    title: `${cocktail.nameEn} 影片`,
    allow: "autoplay; encrypted-media; fullscreen; picture-in-picture",
    allowfullscreen: true,
    // YouTube 需要來源網址才能播放。
    referrerpolicy: "strict-origin-when-cross-origin",
  });
  ui.player.replaceChildren(frame);
  frame.focus();
}

// 換成封面會移除原本的 iframe，播放中的影片隨之停止。
function showCover(video) {
  const button = el("button", { type: "button", className: "video-cover", "aria-label": `播放 ${video.cocktail.nameEn} 影片` }, [
    cocktailImage(video.cocktail, data, { lazy: false, decorative: true }),
    el("span", { className: "play" }, [icon("M8 5.5v13l10.5-6.5Z", 32)]),
  ]);
  button.addEventListener("click", () => playVideo(video));
  ui.player.replaceChildren(button);
}

function selectVideo(video) {
  current = video;
  showCover(video);
  ui.info.replaceChildren(
    el("div", {}, [
      el("h2", { className: "cocktail-name-en mb-0", lang: "en", text: video.cocktail.nameEn }),
      el("p", { className: "cocktail-name-zh mb-0", text: video.cocktail.nameZh }),
    ]),
    el("a", {
      className: "d-inline-block py-2", target: "_blank", rel: "noopener",
      href: `https://www.youtube.com/watch?v=${encodeURIComponent(video.youtubeId)}`, text: "在 YouTube 觀看",
    }),
  );
  markCurrent();
}

function setPressed(button, pressed) {
  button.classList.toggle("active", pressed);
  button.setAttribute("aria-pressed", String(pressed));
}

function markCurrent() {
  for (const item of ui.playlist.children) setPressed(item, item.dataset.id === current?.cocktail.id);
}

const isMobileList = () => getComputedStyle(ui.toggle).display !== "none";
const listPanel = () => window.bootstrap.Collapse.getOrCreateInstance(ui.panel, { toggle: false });

// 清單收合後原本的按鈕會消失，所以把焦點移到播放鍵。
function returnToPlayer() {
  if (isMobileList()) {
    ui.panel.addEventListener("hidden.bs.collapse", () => {
      ui.player.querySelector("button")?.focus({ preventScroll: true });
      ui.player.scrollIntoView({ block: "nearest" });
    }, { once: true });
    listPanel().hide();
  } else {
    ui.player.scrollIntoView({ block: "nearest" });
  }
}

function showCategory(category) {
  const listed = videos.filter(({ cocktail }) => cocktail.ibaCategory === category.id);
  for (const button of ui.categories.children) setPressed(button, button.dataset.id === category.id);
  ui.toggleText.textContent = `${category.labelZh}清單（${listed.length} 款）`;
  ui.playlist.replaceChildren(...listed.map((video) => {
    const item = el("button", { type: "button", className: "list-group-item list-group-item-action", "data-id": video.cocktail.id }, [
      el("span", { className: "cocktail-name-en", lang: "en", text: video.cocktail.nameEn }),
      el("span", { className: "cocktail-name-zh", text: video.cocktail.nameZh }),
    ]);
    item.addEventListener("click", () => {
      selectVideo(video);
      returnToPlayer();
    });
    return item;
  }));
  markCurrent();
  ui.playlist.scrollTop = ui.playlist.querySelector(".active")?.offsetTop ?? 0;
}

function renderVideos() {
  if (videos.length === 0) return;
  ui.categories.replaceChildren(...data.taxonomy.categories
    .filter(({ id }) => videos.some(({ cocktail }) => cocktail.ibaCategory === id))
    .map((category) => {
      const button = el("button", { type: "button", className: "btn btn-outline-primary", "data-id": category.id, text: category.labelZh });
      button.addEventListener("click", () => {
        showCategory(category);
        if (isMobileList()) listPanel().show();
      });
      return button;
    }));
  selectVideo(videos[0]);
  showCategory(data.taxonomy.categories.find(({ id }) => id === current.cocktail.ibaCategory));
}

// ---------- 起源地圖 ----------

function originEntry({ cocktail, place, note }) {
  return [
    el("a", { href: cocktailUrl(cocktail.id), "aria-label": `看 ${cocktail.nameZh} ${cocktail.nameEn} 的酒譜` }, [
      el("span", { className: "cocktail-name-en", lang: "en", text: cocktail.nameEn }),
    ]),
    el("p", { className: "origin-place mb-0", text: place }),
    el("p", { className: "mb-0", text: note }),
  ];
}

function renderOrigins() {
  ui.origins.replaceChildren(...origins.map((origin) => el("li", { className: "origin-item" }, originEntry(origin))));
  const sources = new Map(origins.flatMap((origin) => origin.sources).map((source) => [source.url, source]));
  ui.sources.replaceChildren(...[...sources.values()].filter(({ url }) => url.startsWith("https://")).map(({ url, title }) =>
    el("li", {}, [el("a", { href: url, target: "_blank", rel: "noopener", text: title })])));
}

function mapMessage(text) {
  ui.mapStatus.replaceChildren(el("div", { className: "alert alert-info", role: "status", text }));
}

// 頁籤隱藏時容器沒有尺寸，所以第一次切到頁籤才建立地圖。
function showMap() {
  if (map) {
    map.invalidateSize();
    return;
  }
  const L = window.L;
  if (!L) {
    ui.map.hidden = true;
    mapMessage("地圖讀取失敗，地點請看清單。");
    return;
  }
  map = L.map(ui.map, { scrollWheelZoom: false, zoomControl: false, worldCopyJump: true });
  map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
  L.control.zoom({ zoomInTitle: "放大", zoomOutTitle: "縮小" }).addTo(map);

  // 座標相同的酒款共用一個標記。
  const points = new Map();
  for (const origin of origins) {
    const key = `${origin.lat},${origin.lng}`;
    points.set(key, [...(points.get(key) ?? []), origin]);
  }
  map.fitBounds(origins.map(({ lat, lng }) => [lat, lng]), { padding: [32, 32] });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> 貢獻者',
  })
    .on("tileerror", () => mapMessage("地圖底圖讀取失敗，地點請看清單。"))
    .addTo(map);

  for (const group of points.values()) {
    const popup = el("div", {}, group.map((origin) => el("div", { className: "origin-entry" }, originEntry(origin))));
    L.marker([group[0].lat, group[0].lng], {
      icon: L.divIcon({ className: "map-pin", iconSize: [28, 28], popupAnchor: [0, -10] }),
      title: `${group[0].place}：${group.map(({ cocktail }) => cocktail.nameEn).join("、")}`,
      riseOnHover: true,
    }).bindPopup(popup, { maxWidth: 260 }).addTo(map);
  }
  map.on("popupopen", ({ popup }) => {
    popup.getElement().querySelector(".leaflet-popup-close-button")?.setAttribute("aria-label", "關閉");
  });
}

// ---------- 載入 ----------

async function start(retry = false) {
  ui.status.replaceChildren(el("p", { className: "d-flex align-items-center gap-2", role: "status" }, [
    el("span", { className: "spinner-border spinner-border-sm", "aria-hidden": "true" }),
    el("span", { text: "載入影片與地點" }),
  ]));
  try {
    const [loaded, culture] = await Promise.all([loadData(), loadCulture()]);
    data = loaded;
    const withCocktail = (entries) => entries
      .map((entry) => ({ ...entry, cocktail: data.byId.get(entry.cocktailId) }))
      .filter(({ cocktail }) => cocktail);
    origins = withCocktail(culture.origins);
    videos = withCocktail(culture.videos);
    renderVideos();
    renderOrigins();
  } catch {
    ui.status.replaceChildren(errorAlert("影片與地點資料讀取失敗，請檢查網路後重試。", () => start(true)));
    if (retry) ui.status.querySelector("button").focus();
    return;
  }
  ui.status.replaceChildren();
  ui.content.hidden = false;
}

ui.mapTab.addEventListener("shown.bs.tab", showMap);
ui.videoTab.addEventListener("hidden.bs.tab", () => {
  if (current) showCover(current);
});
start();
