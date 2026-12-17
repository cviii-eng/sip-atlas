export const TASTE_AXES = ["sour", "sweet", "bitter", "spirit"];

const PRIMARY_COUNT = 3;

const isScore = (value) => Number.isInteger(value) && value >= 0 && value <= 5;

const unique = (values) => [...new Set(values ?? [])];

const compareText = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const byName = (a, b) =>
  compareText(a.nameEn.toLowerCase(), b.nameEn.toLowerCase()) || compareText(a.id, b.id);

function isEligible(cocktail) {
  return (
    cocktail?.status === "published" &&
    cocktail.rating?.status === "calibrated" &&
    TASTE_AXES.every((axis) => isScore(cocktail.taste?.[axis])) &&
    Array.isArray(cocktail.bases) &&
    cocktail.bases.length > 0 &&
    Array.isArray(cocktail.aromas)
  );
}

function getCandidates(cocktails, base) {
  return cocktails.filter(
    (cocktail) => isEligible(cocktail) && (!base || cocktail.bases.includes(base)),
  );
}

function compare(cocktail, taste, axes, aromas) {
  const differences = axes.map((axis) => ({
    axis,
    preferred: taste[axis],
    actual: cocktail.taste[axis],
    delta: cocktail.taste[axis] - taste[axis],
  }));
  const matchedAromas = aromas.filter((id) => cocktail.aromas.includes(id));
  const missingAromas = aromas.filter((id) => !cocktail.aromas.includes(id));

  const axisCount = Math.max(1, axes.length);
  const aromaCount = Math.max(1, aromas.length);
  const totalDifference = differences.reduce((sum, item) => sum + Math.abs(item.delta), 0);

  // 用共同分母的整數比較，避免小數誤差造成錯誤的同分。
  const scoreNumerator = totalDifference * aromaCount + missingAromas.length * axisCount;
  const scoreDenominator = axisCount * aromaCount;

  return {
    cocktail,
    score: scoreNumerator / scoreDenominator,
    scoreNumerator,
    scoreDenominator,
    tasteDistance: totalDifference / axisCount,
    aromaPenalty: missingAromas.length / aromaCount,
    differences,
    matchedAromas,
    missingAromas,
  };
}

function featured(cocktail) {
  return {
    cocktail,
    score: null,
    scoreNumerator: null,
    scoreDenominator: null,
    tasteDistance: null,
    aromaPenalty: null,
    differences: [],
    matchedAromas: [],
    missingAromas: [],
  };
}

const byFeaturedRank = (a, b) =>
  (a.featuredRank ?? Infinity) === (b.featuredRank ?? Infinity)
    ? byName(a, b)
    : (a.featuredRank ?? Infinity) - (b.featuredRank ?? Infinity);

export function rankCocktails(cocktails, preference = {}) {
  const taste = preference.taste ?? {};
  const aromas = unique(preference.aromas);
  const axes = TASTE_AXES.filter((axis) => taste[axis] !== null && taste[axis] !== undefined);

  const invalidAxis = axes.find((axis) => !isScore(taste[axis]));
  if (invalidAxis) {
    throw new RangeError(`${invalidAxis} 必須是 0–5 的整數或 null`);
  }

  const candidates = getCandidates(cocktails, preference.base);
  const result = (mode, ranked, primary, boundaryTies) => ({
    mode,
    candidateCount: candidates.length,
    rankedCount: ranked.length,
    primary,
    boundaryTies,
  });

  if (candidates.length === 0) {
    return result("no-candidates", [], [], []);
  }

  if (axes.length === 0 && aromas.length === 0) {
    const ranked = [...candidates].sort(byFeaturedRank).map(featured);
    return result("featured", ranked, ranked.slice(0, PRIMARY_COUNT), []);
  }

  let ranked = candidates.map((cocktail) => compare(cocktail, taste, axes, aromas));
  if (axes.length === 0) {
    ranked = ranked.filter((item) => item.matchedAromas.length > 0);
    if (ranked.length === 0) {
      return result("no-aroma-matches", [], [], []);
    }
  }

  ranked.sort(
    (a, b) => a.scoreNumerator - b.scoreNumerator || byName(a.cocktail, b.cocktail),
  );
  const primary = ranked.slice(0, PRIMARY_COUNT);
  const cutoff = primary.at(-1).scoreNumerator;
  const boundaryTies = ranked
    .slice(PRIMARY_COUNT)
    .filter((item) => item.scoreNumerator === cutoff);

  return result("ranked", ranked, primary, boundaryTies);
}

export function getAromaCounts(cocktails, base, aromaIds) {
  const candidates = getCandidates(cocktails, base);
  return Object.fromEntries(
    unique(aromaIds).map((id) => [
      id,
      candidates.filter((cocktail) => cocktail.aromas.includes(id)).length,
    ]),
  );
}
