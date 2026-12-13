/**
 * Shared <title> and meta-description helpers.
 *
 * 2026-10 rewrite — why this file replaced `truncateTitle()`:
 *
 * 1. No trailing "..." anywhere. The previous helper appended "..." after a
 *    fixed-length cut, so product titles were published as
 *    "BW-861 Multi-Function Universal Wiper... | Lelion Autoparts". Google
 *    truncates the SERP snippet itself; a hard-coded "..." only burns space and
 *    was the visible symptom of a mid-sentence cut.
 *
 * 2. Cut on the TAIL, not the head. Catalogue product names are long (median 84
 *    characters) and share long generic prefixes, e.g.
 *    "Wholesale Car External Accessories Front Windshield Wiper Blade for
 *    BMW 5 SERIES 2004-2009". The differentiating vehicle / year information
 *    sits at the END of the string, so cutting the tail to 60 characters
 *    collapsed 153 URLs onto identical titles ("...Front Windshield Wiper"
 *    repeated 22x). `condenseText()` drops generic leading words instead and
 *    keeps the distinctive tail.
 *
 * 3. Descriptions must be unique too. The imported catalogue reuses the same
 *    short description for many records ("wholesale special wiper blade" appears
 *    on 38 products), so `buildDescription()` appends the product name whenever
 *    the source description is too short to stand on its own.
 */

export const BRAND_NAME = "Lelion Autoparts";
/** ~600px SERP budget for a <title>. */
export const TITLE_MAX = 60;
/** Google truncates meta descriptions around 155-160 characters. */
export const DESC_MAX = 155;
/** Below this length a source description is too generic to be page-unique. */
export const SHORT_DESC = 110;

export type TitleOptions = {
  /** Brand suffix. Pass `null` to omit it. Defaults to {@link BRAND_NAME}. */
  brand?: string | null;
  /** Maximum total length. Defaults to {@link TITLE_MAX}. */
  max?: number;
};

/** Collapse all whitespace runs and trim. */
function squash(text: string): string {
  return String(text ?? "").replace(/\s+/g, " ").trim();
}

/** Remove leading/trailing separator punctuation left behind by a cut. */
function trimEdges(text: string): string {
  return text
    .replace(/^[\s,;:.|/\\\-–—]+/u, "")
    .replace(/[\s,;:.|/\\\-–—]+$/u, "");
}

/**
 * Clamp `text` to `max` characters on a word boundary, without appending any
 * ellipsis. Falls back to a hard cut only when no usable space exists.
 */
export function clampText(text: string, max: number = DESC_MAX): string {
  const value = squash(text);
  if (value.length <= max) return value;
  const cut = value.slice(0, max);
  const space = cut.lastIndexOf(" ");
  const head = space > Math.floor(max * 0.5) ? cut.slice(0, space) : cut;
  return trimEdges(head);
}

/** Abbreviations that end in "." but are not sentence boundaries. */
const DESC_ABBREV = /^(?:Stk|sh|st|шт|No|Nos|e\.g|i\.e|vs|etc|Inc|Ltd|Co|Dr|Mr|Mrs|Ms|Prof|approx|min|max|Art|Nr|ca|z\.B|bzw|kg|mm|cm|in|sq|ft|oz|lb|U\.S|U\.K)$/i;
/** Function words that must not be left dangling at a cut. */
const DESC_DANGLING = /\s+(?:per|the|and|of|a|to|in|with|for|from|by|or|as|on|at|is|are|its|this|that|an)$/i;

/** Split `text` into sentences without breaking on "Stk.", "No.", "шт.", decimals. */
function splitSentences(text: string): string[] {
  const parts: string[] = [];
  let start = 0;
  const re = /[.!?。！？]+(?=\s|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const before = text.slice(start, m.index);
    const last = before.trim().split(/\s+/).pop() || "";
    if (DESC_ABBREV.test(last)) continue;
    const end = m.index + m[0].length;
    if (m[0][0] === "." && /\d/.test(text[end] || "")) continue; // decimal, e.g. 3.5
    parts.push(text.slice(start, end).trim());
    start = end;
  }
  if (text.slice(start).trim()) parts.push(text.slice(start).trim());
  return parts.filter(Boolean);
}

/** Strip trailing separators / dangling function words left by a cut. */
function cleanDescTail(text: string): string {
  let s = trimEdges(text);
  s = s.replace(DESC_DANGLING, "");
  return trimEdges(s);
}

/**
 * Description-specific clamp: publish only WHOLE sentences, never a half-cut
 * phrase. If no single sentence fits `max`, fall back to the last clause
 * boundary (comma/semicolon/dash) inside the budget, dropping any unbalanced
 * "(" and trailing function words. A shorter complete sentence beats a longer
 * broken one — Google truncates the SERP snippet itself, so our job is only to
 * avoid publishing an incomplete sentence as the source.
 */
export function clampDescription(text: string, max: number = DESC_MAX): string {
  const value = squash(text);
  if (value.length <= max) return value;
  const sentences = splitSentences(value);
  let out = "";
  for (const s of sentences) {
    const candidate = (out + " " + s).trim();
    if (candidate.length <= max) out = candidate;
    else break;
  }
  if (out) return out;

  // Fallback: a single sentence longer than the budget.
  let piece = value.slice(0, max);
  const boundaryChars = [",", ";", "—", "–", ":"];
  const bounds: number[] = [];
  for (let i = 0; i < piece.length; i++) if (boundaryChars.includes(piece[i])) bounds.push(i);
  const usable = bounds.filter((i) => i >= max * 0.45);
  if (usable.length) piece = piece.slice(0, usable[usable.length - 1]);
  else {
    const sp = piece.lastIndexOf(" ");
    if (sp >= max * 0.4) piece = piece.slice(0, sp);
  }
  piece = cleanDescTail(piece);
  if ((piece.match(/\(/g) || []).length > (piece.match(/\)/g) || []).length) {
    const i = piece.lastIndexOf("(");
    if (i > 0) piece = cleanDescTail(piece.slice(0, i));
  }
  return piece;
}

/**
 * Length-capped copy of `text` that preserves its distinctive tail by dropping
 * generic leading words. Used for <title>, where the differentiator of a
 * catalogue product name sits at the end.
 */
export function condenseText(text: string, max: number = TITLE_MAX): string {
  const value = squash(text);
  if (value.length <= max) return value;
  const words = value.split(" ");
  let start = 0;
  while (start < words.length - 3 && words.slice(start + 1).join(" ").length > max) {
    start += 1;
  }
  return clampText(words.slice(start + 1).join(" "), max);
}

/**
 * Build a single page <title>.
 *
 * Order of preference: full name + brand, then the full name alone, then a
 * condensed name that keeps its tail. The result never contains a trailing
 * "..." and never exceeds `max`.
 */
export function buildTitle(name: string, options: TitleOptions = {}): string {
  const max = options.max ?? TITLE_MAX;
  const brand = options.brand === undefined ? BRAND_NAME : options.brand;
  const value = squash(name);

  if (brand) {
    const withBrand = value + " | " + brand;
    if (withBrand.length <= max) return withBrand;
  }
  if (value.length <= max) return value;
  return condenseText(value, max);
}

/**
 * Title builder for EDITORIAL pages (blog articles).
 *
 * `buildTitle()` is tuned for the imported catalogue: product names share long
 * generic prefixes ("Wholesale Car External Accessories Front Windshield
 * Wiper Blade for BMW 5 SERIES 2004-2009") and the differentiating vehicle and
 * year sit at the END, so `condenseText()` deliberately drops leading words.
 *
 * Editorial titles are the opposite: the head carries the topic keyword
 * ("China's Wiper Blade Industry in 2026: ...", "Wiper Blade Quality Testing:
 * ..."). Reusing `condenseText()` there published headless fragments — 58 of 72
 * blog titles were affected, e.g. "in 2026: Stricter Rules, Cleaner Rubber,
 * Smarter Wipers" and "Testing: Complete Inspection Guide Before Bulk Orders".
 *
 * This helper therefore cuts the TAIL only:
 *   1. the plain title, if it fits;
 *   2. the branded title, if it fits;
 *   3. otherwise the deepest clause boundary (dash, colon, comma, bracket) at
 *      or after 45% of the budget, so the head survives;
 *   4. if there is no boundary, the last space — a word is never cut in half;
 *   5. trailing function words left dangling by the cut are stripped.
 *
 * The brand suffix is dropped rather than truncated, because a head cut short
 * by the brand reservation produced fragments like
 * "Universelle vs Flachbalken- vs | Lelion Autoparts".
 */
const ARTICLE_BOUNDARY = [
  " — ", " – ", " | ", ": ", "：", "；", "; ", ", ", "，", "、", " (", " - ",
];

/** Function words that must not be left dangling at the end of a cut title. */
const ARTICLE_DANGLING =
  /\s+(?:per|the|and|of|a|to|in|with|for|from|by|or|as|on|at|is|are|its|this|that|an|y|e|de|del|la|el|los|las|con|para|por|en|un|una|und|der|die|das|des|dem|den|mit|für|von|im|zur|zum|et|le|les|du|pour|avec|sur|dans|au|aux|и|в|на|с|для|по|из|от|до|как|что|или)$/i;

function cleanArticleTail(text: string): string {
  let value = trimEdges(text);
  let previous = "";
  while (previous !== value) {
    previous = value;
    value = trimEdges(value.replace(ARTICLE_DANGLING, ""));
  }
  return value;
}

/** Keep the head of `text`, cutting at the deepest clause boundary within `max`. */
function clampArticleHead(text: string, max: number = TITLE_MAX): string {
  const value = squash(text);
  if (value.length <= max) return value;

  const floor = Math.floor(max * 0.45);
  const bounds: number[] = [];
  for (const token of ARTICLE_BOUNDARY) {
    const index = value.lastIndexOf(token, max);
    if (index >= floor) bounds.push(index);
  }
  if (bounds.length) {
    const cut = Math.max(...bounds);
    return cleanArticleTail(value.slice(0, cut));
  }

  const piece = value.slice(0, max);
  const space = piece.lastIndexOf(" ");
  return cleanArticleTail(space > 0 ? piece.slice(0, space) : piece);
}

/**
 * Build a <title> for an editorial page, preserving the leading keywords.
 * Never exceeds `max` and never ends in a partial word.
 */
export function buildArticleTitle(
  name: string,
  options: TitleOptions = {}
): string {
  const max = options.max ?? TITLE_MAX;
  const brand = options.brand === undefined ? BRAND_NAME : options.brand;
  const value = squash(name);

  if (value.length <= max) return value;
  if (brand) {
    const branded = value + " | " + brand;
    if (branded.length <= max) return branded;
  }
  return clampArticleHead(value, max);
}

/**
 * Build a page meta description that is unique per page.
 *
 * If the source description is shorter than {@link SHORT_DESC} characters the
 * product name is appended, so records sharing one boilerplate sentence still
 * publish distinct descriptions.
 */
export function buildDescription(
  desc: string,
  name: string,
  max: number = DESC_MAX
): string {
  const body = squash(desc);
  const label = squash(name);
  // Some catalogue records store a self-echoing "X — X" / "X - X" description
  // (the same phrase repeated on both sides of a dash). Publishing it verbatim
  // wastes the snippet; keep only one copy before deciding whether to append the
  // product name. Only strip when the two halves are identical.
  const parts = body.split(/\s+[—–-]\s+/);
  const clean = parts.length === 2 && parts[0].trim() === parts[1].trim()
    ? parts[0].trim()
    : body;
  const base =
    clean.length >= SHORT_DESC || !label ? clean : squash(clean + " — " + label);
  return clampDescription(base, max);
}

export type TitleEntry = {
  /** Stable, unique key (the catalogue id). */
  key: string;
  /** Localised display name. */
  name: string;
  /**
   * Unique token appended when two entries would otherwise share a title.
   * Defaults to `key`.
   */
  distinct?: string;
};

/**
 * Resolve one unique <title> per entry.
 *
 * `buildTitle()` alone cannot guarantee uniqueness: two catalogue records may
 * carry the exact same localised name. (Real case: `bw-826-193` / `bw-826-205`
 * shared one Spanish and one Chinese name; the duplicate was consolidated into a
 * single page on 2026-10-15, but the guard stays so a future duplicate can never
 * publish two identical titles.) Any title produced more than once therefore gets
 * its catalogue id appended, which is unique by construction.
 */
export function buildUniqueTitles(
  entries: TitleEntry[],
  max: number = TITLE_MAX
): Map<string, string> {
  const titles = new Map<string, string>();
  const byTitle = new Map<string, string[]>();
  const byKey = new Map<string, TitleEntry>();

  for (const entry of entries) {
    byKey.set(entry.key, entry);
    const title = buildTitle(entry.name, { max });
    titles.set(entry.key, title);
    const bucket = byTitle.get(title);
    if (bucket) bucket.push(entry.key);
    else byTitle.set(title, [entry.key]);
  }

  for (const keys of byTitle.values()) {
    if (keys.length < 2) continue;
    for (const key of keys) {
      const entry = byKey.get(key);
      if (!entry) continue;
      const tail = entry.distinct || key;
      const suffix = " | " + tail;
      const budget = max - suffix.length;
      const head = budget > 20 ? condenseText(entry.name, budget) : "";
      titles.set(key, (head ? head + suffix : tail).slice(0, max));
    }
  }

  return titles;
}
