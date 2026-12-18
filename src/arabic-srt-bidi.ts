/**
 * Zero-dependency Arabic RTL BiDi punctuation fixer & Meta .srt naming helper.
 * MIT License — maintained by Gulf Ad Studio (https://www.gulfadstudio.com/tools/arabic-srt-subtitle-fixer).
 */

export const UTF8_BOM = "\uFEFF";
export const RLE = "\u202B";
export const PDF = "\u202C";
export const LRM = "\u200E";
export const RLM = "\u200F";

const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
const ARABIC_DIACRITICS_RE = /[\u064B-\u065F\u0670\u0640]/g;
const BIDI_CONTROLS_RE = /[\u202A-\u202E\u2066-\u2069\u200E\u200F]/g;
const LTR_RUN_RE =
  /(?:https?:\/\/[^\s]+|[A-Za-z0-9][A-Za-z0-9@._/:+-]*[A-Za-z0-9%]|[A-Za-z0-9]+)/g;

export function containsArabic(text: string): boolean {
  return ARABIC_RE.test(text);
}

export function stripBidiControls(text: string): string {
  return text.replace(BIDI_CONTROLS_RE, "");
}

/**
 * Fixes reversed Arabic punctuation and mixed Latin/numeric tokens inside NLEs
 * (CapCut, Premiere Pro, Meta Ads Manager) without mutating pure-English lines.
 * Idempotent: running twice produces identical output.
 */
export function fixArabicBidiLine(line: string): string {
  const clean = stripBidiControls(line).trim();
  if (!clean || !containsArabic(clean)) return clean;

  const isolated = clean.replace(LTR_RUN_RE, (token) => `${LRM}${token}${LRM}`);
  return `${RLE}${isolated}${RLM}${PDF}`;
}

export function fixArabicBidiText(text: string, includeUtf8Bom = false): string {
  const normalized = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const fixed = normalized
    .split("\n")
    .map((line) => {
      if (
        /^\d+$/.test(line.trim()) ||
        line.includes("-->") ||
        line.trim().toUpperCase() === "WEBVTT"
      ) {
        return line.trim();
      }
      return fixArabicBidiLine(line);
    })
    .join("\n");
  return includeUtf8Bom ? `${UTF8_BOM}${fixed}` : fixed;
}

/** Diacritic- and tatweel-stripped word counter for accurate 15s/30s Arabic voiceover pacing. */
export function countSpokenWords(text: string): number {
  const stripped = stripBidiControls(text)
    .normalize("NFKD")
    .replace(ARABIC_DIACRITICS_RE, "")
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .trim();
  if (!stripped) return 0;
  return stripped.split(/\s+/).filter(Boolean).length;
}

/**
 * Caption codes for Meta `.srt` filenames. Meta lists Arabic only as `ar_AR`
 * (no per-country Arabic codes such as `ar_SA`) and US English as `en_US`.
 */
export type MetaCaptionLocale = "ar_AR" | "en_US";

/** Returns Meta Ads Manager's required locale-suffixed `.srt` filename. */
export function metaSubtitleFilename(
  baseName: string,
  locale: MetaCaptionLocale,
): string {
  const slug =
    baseName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-+|-+$/g, "") || "ad";
  return `${slug}.${locale}.srt`;
}
