// 載入 data/*.json。失敗時清掉快取，讓重試可以重新抓。

const cache = new Map();

function fetchJson(name) {
  if (!cache.has(name)) {
    const url = new URL(`../data/${name}`, import.meta.url);
    const request = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
      return response.json();
    });
    request.catch(() => cache.delete(name));
    cache.set(name, request);
  }
  return cache.get(name);
}

export async function loadData() {
  const [cocktailFile, taxonomy] = await Promise.all([
    fetchJson("cocktails.json"),
    fetchJson("taxonomy.json"),
  ]);
  const cocktails = (cocktailFile.cocktails ?? []).filter((c) => c.status === "published");
  const byId = new Map(cocktails.map((c) => [c.id, c]));

  const dictionaries = new Map();
  for (const [group, entries] of Object.entries(taxonomy)) {
    if (Array.isArray(entries)) dictionaries.set(group, new Map(entries.map((e) => [e.id, e])));
  }
  const label = (group, id) => dictionaries.get(group)?.get(id)?.labelZh ?? id;
  const ids = (group) => [...(dictionaries.get(group)?.keys() ?? [])];

  return { cocktails, byId, taxonomy, label, ids };
}

// 與酒款分開載入，詳情頁讀不到詞條時仍能顯示酒譜。
export async function loadGlossary() {
  return (await fetchJson("glossary.json")).entries ?? [];
}

// 文化頁專用：影片與起源地。
export async function loadCulture() {
  const { videos = [], origins = [] } = await fetchJson("culture.json");
  return { videos, origins };
}

export function assetUrl(path) {
  return new URL(`../${path}`, import.meta.url).href;
}
