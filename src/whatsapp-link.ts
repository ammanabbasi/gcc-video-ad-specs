/**
 * Zero-dependency GCC WhatsApp (wa.me) & paid-social UTM helper.
 * Live interactive tool: https://www.gulfadstudio.com/tools/whatsapp-ad-link-generator
 */

export type GccCountryCode = "SA" | "AE" | "QA" | "KW" | "BH" | "OM";

interface GccPhoneRule {
  callingCode: string;
  nationalPattern: RegExp;
}

export const GCC_PHONE_RULES: Record<GccCountryCode, GccPhoneRule> = {
  SA: { callingCode: "966", nationalPattern: /^[15]\d{8}$/ },
  AE: { callingCode: "971", nationalPattern: /^(?:5\d{8}|[234679]\d{7})$/ },
  QA: { callingCode: "974", nationalPattern: /^[3-7]\d{7}$/ },
  KW: { callingCode: "965", nationalPattern: /^[124569]\d{7}$/ },
  BH: { callingCode: "973", nationalPattern: /^[1367]\d{7}$/ },
  OM: { callingCode: "968", nationalPattern: /^[279]\d{7}$/ },
};

/** Convert Arabic-Indic (٠-٩) and Persian (۰-۹) digits to ASCII 0-9. */
export function toAsciiDigits(input: string): string {
  return input.replace(/[٠-٩۰-۹]/g, (ch) => {
    const code = ch.codePointAt(0) ?? 0;
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

/**
 * Normalize a GCC phone number to digits-only international E.164 (no "+", no spaces, no trunk 0).
 * Repairs common ad-manager mistakes such as "+966 050 123 4567" -> "966501234567".
 */
export function normalizeGccPhone(
  raw: string,
  country: GccCountryCode,
): string | null {
  const cleaned = toAsciiDigits(raw).trim().replace(/\(\s*0\s*\)/g, "");
  let digits = cleaned.replace(/[^\d]/g, "");
  const hasIntlPrefix = cleaned.startsWith("+") || digits.startsWith("00");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (!digits) return null;

  const ownRule = GCC_PHONE_RULES[country];
  if (!hasIntlPrefix) {
    const national = digits.replace(/^0+/, "");
    if (ownRule.nationalPattern.test(national)) {
      return ownRule.callingCode + national;
    }
  }

  for (const rule of Object.values(GCC_PHONE_RULES)) {
    if (!digits.startsWith(rule.callingCode)) continue;
    const national = digits.slice(rule.callingCode.length).replace(/^0+/, "");
    return rule.nationalPattern.test(national)
      ? rule.callingCode + national
      : null;
  }

  return null;
}

/** Build a verified https://wa.me/<digits> deep link with optional pre-filled UTF-8 greeting. */
export function buildGccWaMeLink(
  rawPhone: string,
  country: GccCountryCode,
  prefillMessage?: string,
): string | null {
  const digits = normalizeGccPhone(rawPhone, country);
  if (!digits) return null;
  const base = `https://wa.me/${digits}`;
  const text = prefillMessage?.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Attach clean UTM parameters to an https:// landing or Snapchat Swipe-Up bridge URL. */
export function buildPlatformUtmUrl(
  rawUrl: string,
  params: { source: string; medium: string; campaign: string; content?: string },
): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    return null;
  }
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (!url.hostname.includes(".")) return null;
    const clean = (v: string) =>
      v.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 64);
    url.searchParams.set("utm_source", clean(params.source) || "social");
    url.searchParams.set("utm_medium", clean(params.medium) || "paid_social");
    url.searchParams.set("utm_campaign", clean(params.campaign) || "gcc_video_ad");
    if (params.content) {
      const content = clean(params.content);
      if (content) url.searchParams.set("utm_content", content);
    }
    return url.toString();
  } catch {
    return null;
  }
}
