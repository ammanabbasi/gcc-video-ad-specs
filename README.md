# GCC Short-Form Video Ad Specs & Utilities (`gcc-video-ad-specs`)

Open-source JSON specifications and zero-dependency TypeScript helpers for vertical (`9:16`, `1080 × 1920`) paid-social video advertising across the six Gulf Cooperation Council (**GCC**) markets: **Saudi Arabia (`SA`), United Arab Emirates (`AE`), Qatar (`QA`), Kuwait (`KW`), Bahrain (`BH`), and Oman (`OM`)**.

Maintained by **[Gulf Ad Studio](https://www.gulfadstudio.com)** — a pay-per-campaign bilingual Arabic & English video ad studio built for GCC businesses and agencies ([For Agencies](https://www.gulfadstudio.com/agencies) · [العربية](https://www.gulfadstudio.com/ar)).

---

## 7 Free Interactive GCC Ad Tools (Zero Login, Browser-Only)

Use our free, zero-upload browser utilities built on these specifications:

- **[9:16 Safe Zone Checker + 1080×1920 PNG Templates](https://www.gulfadstudio.com/tools/safe-zone-checker)** ([العربية](https://www.gulfadstudio.com/ar/tools/safe-zone-checker)) — Drop any local `1080 × 1920` MP4/MOV/image in your browser (never uploaded), inspect TikTok/Reels/Snapchat overlays + Arabic RTL lower-third fit, and download transparent `1080 × 1920` PNG overlays for CapCut, Premiere Pro, or Canva. Its Reels overlay is still our earlier estimate (`422 px` bottom); Meta's Reels figures are in the summary below.
- **[GCC WhatsApp (`wa.me`), QR Code & UTM Ad Link Builder](https://www.gulfadstudio.com/tools/whatsapp-ad-link-generator)** ([العربية](https://www.gulfadstudio.com/ar/tools/whatsapp-ad-link-generator)) — Validate all 6 GCC calling codes (`+966`, `+971`, `+974`, `+965`, `+973`, `+968`), auto-strip erroneous local trunk zeros (`+966 05...`), download scannable SVG/PNG QR codes, copy EN/AR Meta CTWA quick-reply icebreakers, and build platform UTM links.
- **[2027 GCC Campaign Calendar & `.ics` Launch Planner](https://www.gulfadstudio.com/tools/gcc-campaign-calendar)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-campaign-calendar)) — Filter late-2026 & full-2027 Hijri and civic occasions across all 6 GCC countries (including Ramadan 2027 + Saudi Founding Day overlap) with backwards `-21d`/`-14d`/`-7d` milestones and 1-click `.ics` calendar downloads.
- **[GCC Ad Compliance, Claim & Khaleeji Dialect Checker](https://www.gulfadstudio.com/tools/gcc-ad-compliance-checker)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-ad-compliance-checker)) — Deterministic EN/AR pre-flight scanner for risky claims, stiff MSA / cross-GCC dialect slips, Arabic calques, and Country × Vertical permit checklists (KSA MoC/Mawthooq/SFDA/MOH/Fal, UAE Media Council/DHA/DLD Trakheesi, Qatar MOCI).
- **[GCC Video Ad Cost, Break-Even ROAS & Agency Retainer Calculator](https://www.gulfadstudio.com/tools/gcc-ad-roas-calculator)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-ad-roas-calculator)) — 6-GCC + USD Salla/Zid/Shopify unit economics (VAT incl. SA 15% & BH 10% NBR, payment/BNPL/COD drag, Snap & TikTok minimums) plus an Agency Retainer & Margin tab.
- **[Arabic RTL `.srt`/`.vtt` BiDi Fixer + 6-Dialect GCC Hook Vault](https://www.gulfadstudio.com/tools/arabic-srt-subtitle-fixer)** ([العربية](https://www.gulfadstudio.com/ar/tools/arabic-srt-subtitle-fixer)) — Fix flipped Arabic punctuation for CapCut/Premiere/Meta (`U+202B`/`U+202C` + UTF-8 BOM), export Meta-named `ad.ar_AR.srt` / `ad.en_US.srt` caption files and `.vtt`, check 15s/30s spoken pacing, and customize 24 Khaleeji hooks.
- **[Interactive White-Label Client Approval Sandbox](https://www.gulfadstudio.com/tools/client-approval-demo)** ([العربية](https://www.gulfadstudio.com/ar/tools/client-approval-demo)) — Preview Gulf Ad Studio's no-login agency review experience with custom agency name, safe-zone toggles, and 1-tap Approve / Request Changes simulation.
- **[2026–2027 GCC Short-Form Video Ad Benchmarks Dataset (CC BY 4.0)](https://www.gulfadstudio.com/guides/gcc-short-form-video-ad-benchmarks-2026-2027)** — Compiled DataReportal Digital 2026 6-GCC Snapchat (37.55M) & Instagram (34.85M) reach, safe-zone specs, 6-currency production cost benchmarks, and 2027 seasonal planning dates.

---

## What's Included (`v2.0.0`)

| File | Description |
| :--- | :--- |
| [`specs/safe-zones-9x16.json`](./specs/safe-zones-9x16.json) | `1080 × 1920` pixel and percentage margins: Meta's published Instagram Reels figures (14% top, 35% bottom, 6% each side), plus our working estimates, not official platform specs, for TikTok In-Feed, Snapchat Top Snap and our 3-app safe box (`842 × 1170 px`, which leaves less room at the top and bottom than Meta's Reels figures). |
| [`specs/gcc-markets.json`](./specs/gcc-markets.json) | All 6 GCC markets: ISO2 code, E.164 calling code, national number lengths & regex, currency, standard VAT rate (`SA 15%`, `BH 10%`, `AE/OM 5%`, `QA/KW 0%`), IANA timezone, official weekend days, spoken dialect, and civic holidays. |
| [`specs/gcc-2027-holidays.json`](./specs/gcc-2027-holidays.json) | 2027 seasonal commercial calendar (projected Ramadan 2027 overlap with Saudi Founding Day and Kuwait National & Liberation Days, Eid Al-Fitr 2027, Oman National Day moved to Nov 20–21 under Royal Decree 15/2025, UAE Commemoration Day no-sale note). |
| [`specs/gcc-ad-compliance-permits.json`](./specs/gcc-ad-compliance-permits.json) | Informational 6-GCC × regulated vertical permit authority matrix (MoC, GAMR Mawthooq, SFDA, MOH, REGA Fal, UAE Media Council, DHA, DLD Trakheesi, Qatar MOCI, NHRA, CPA). |
| [`specs/gcc-platform-ad-specs.json`](./specs/gcc-platform-ad-specs.json) | Ad-copy lengths (Meta's recommended `44`-character Reels primary text, TikTok's `100`-character ad text maximum, Snapchat's `32`-character brand name and `34`-character headline), 15s/30s voiceover pacing targets, daily budget floors (Snapchat from `$5/day`; TikTok ad groups above `$20/day`), and 6-GCC VAT rates. |
| [`specs/meta-srt-locales.json`](./specs/meta-srt-locales.json) | Meta's `.srt` caption filename rule: `filename.ar_AR.srt` for Arabic (the only Arabic code on Meta's list) and `filename.en_US.srt` for US English. |
| [`src/whatsapp-link.ts`](./src/whatsapp-link.ts) | Standalone TypeScript helper converting Arabic-Indic digits (`٠١٢٣`), repairing invalid GCC trunk zeros (`+966 05...` -> `9665...`), and generating verified `https://wa.me/...` and platform UTM URLs. |
| [`src/arabic-srt-bidi.ts`](./src/arabic-srt-bidi.ts) | Standalone TypeScript helper fixing reversed Arabic RTL punctuation (`RLE`/`PDF`/`LRM`/`RLM` + optional UTF-8 BOM), diacritic-stripped spoken word counting, and Meta `.srt` locale filenames. |

---

## `1080 × 1920` Safe-Zone Summary

Meta publishes figures for Instagram Reels: leave at least 14% of the top, 35% of the bottom and 6% of each side free of text, logos and other key elements. The TikTok, Snapchat and 3-app rows are our working estimates, not official platform specs. TikTok publishes downloadable safe-zone templates, including Arabic right-to-left versions, and Snapchat shows its safe zone with the Safe Zone toggle in Ads Manager: check those before you launch.

Our working 3-app box (**`842 × 1170 px`**) keeps headlines, prices, logos and **Arabic RTL lower-thirds** (which start on the right edge, where the TikTok and Reels buttons sit in the apps' left-to-right layout) clear of our TikTok and Snapchat estimates. For viewers who use TikTok in Arabic, check TikTok's Arabic right-to-left template. The box's top and bottom are smaller than Meta's Reels figures, so on Reels keep text, prices and calls to action below the top `269 px` and above the bottom `672 px`.

| Placement | Top Clear | Bottom Clear | Right Clear | Left Clear | Safe Center Box |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **3-app box** (our estimate) | `250 px` (13%) | `500 px` (26%) | `173 px` (16%) | `65 px` (6%) | **`842 × 1170 px`** |
| **TikTok In-Feed Ads** (our estimate) | `211 px` (11%) | `500 px` (26%) | `162 px` (15%) | `65 px` (6%) | `853 × 1209 px` |
| **Instagram Reels / Meta** (Meta's published figures) | `269 px` (14%) | `672 px` (35%) | `65 px` (6%) | `65 px` (6%) | `950 × 979 px` |
| **Snapchat Ads (Top Snap)** (our estimate) | `192 px` (10%) | `365 px` (19%) | `54 px` (5%) | `54 px` (5%) | `972 × 1363 px` |

Reels pixels apply Meta's percentages to `1080 × 1920`, rounded. If a Reels ad carries a disclaimer, Meta asks for the bottom 40% (`768 px`) to stay clear.

---

## TypeScript Quick Examples

```ts
import { buildGccWaMeLink, buildPlatformUtmUrl } from "./src/whatsapp-link";
import { fixArabicBidiText, metaSubtitleFilename } from "./src/arabic-srt-bidi";

// Automatically normalizes Arabic-Indic digits and strips invalid "+966 05..." trunk zeros
const wa = buildGccWaMeLink(
  "+966 ٠٥٠ 123 4567",
  "SA",
  "السلام عليكم، شفت إعلان الفيديو وأبغى أستفسر عن العرض.",
);
// => "https://wa.me/966501234567?text=..."

// Fix reversed Arabic punctuation & mixed English/numbers for CapCut, Premiere & Meta
const fixedSrt = fixArabicBidiText("1\n00:00:00,000 --> 00:00:03,000\nخصم 25% في Riyadh اليوم!", true);
const file = metaSubtitleFilename("ramadan-offer", "ar_AR"); // => "ramadan-offer.ar_AR.srt"
```

---

## Primary Data Sources & Attribution

- **Audience reach:** DataReportal Digital 2026 country reports for Saudi Arabia, UAE, Kuwait, Oman, Qatar, and Bahrain (late-2025 platform ad-tool estimates).
- **Platform specs & minimums:**
  - Meta: [Instagram Reels ad specs](https://www.facebook.com/business/ads-guide/update/video/instagram-reels) (14% top, 35% bottom, 6% each side; 44-character primary text recommended); [captions for video ads](https://www.facebook.com/business/help/1675722002698686) and the [`.srt` naming convention](https://www.facebook.com/help/1528795707381162) (case-sensitive language and country codes; Arabic is `ar_AR`); [safe zones and Reels disclaimers](https://www.facebook.com/business/help/980593475366490).
  - Snapchat: [Single Image or Video (Top Snap) specs](https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US) (brand name up to 32 characters, headline up to 34); [cost of Snapchat ads](https://businesshelp.snapchat.com/s/article/cost?language=en_US) (daily budget from USD 5); [safe zones](https://businesshelp.snapchat.com/s/article/safe-zones?language=en_US) (Safe Zone toggle in Ads Manager).
  - TikTok: [In-Feed ad specs and downloadable safe-zone templates](https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads), including Arabic right-to-left versions; [About Budget](https://ads.tiktok.com/resources/help/article/budget) (ad group budgets must exceed USD 20 a day); [ad preview page](https://ads.tiktok.com/standalone-preview/home) (ad text up to 100 characters, 4–60 recommended).
- **Safe-zone pixel bands for TikTok, Snapchat and the 3-app box:** our working estimates, not official platform specs.
- **GCC civic dates & VAT:** Verified against official decrees including Oman Royal Decree 15/2025 (National Day moved to 20–21 November), Bahrain NBR 10% standard VAT (2022), and UAE official holiday naming (Eid Al Etihad, 2 December; Commemoration Day, 30 November).

---

## Changelog

**v2.0.0 (17 December 2026): corrections, with breaking changes**

- Meta caption codes: `ar_AR` is the only Arabic code on Meta's list, so `meta-srt-locales.json` drops `ar_SA`, `ar_AE`, `ar_QA`, `ar_KW`, `ar_BH` and `ar_OM`, and `metaSubtitleFilename()` accepts only `"ar_AR" | "en_US"` (TypeScript code that passes an old code no longer compiles).
- Instagram Reels bands follow Meta's published figures (14% top, 35% bottom, 6% each side: `269` / `672` / `65 px`, safe box `950 × 979 px`) instead of our earlier estimate (13% top, 22% bottom, 16% right, 6% left).
- Meta primary text: `instagram_reels.copyLimits.primaryTextAboveFoldChars` (125) and `instagram_reels.copyLimits.headlineMaxChars` (40) are replaced by `primaryTextRecommendedChars` (44), Meta's Reels recommendation; Meta's Reels specs list no headline. In `gcc-platform-ad-specs.json`, `adCopyCharacterLimits.metaPrimaryTextRecommendedMax` (125) is replaced by `metaReelsPrimaryTextRecommendedChars` (44).
- Snapchat brand name limit is 32 characters (was 25); the headline limit stays 34.
- TikTok, Snapchat and 3-app bands are labelled as our working estimates, not official platform specs (`bandsBasis`), and the 3-app box is marked `meetsMetaReelsFigures: false`.
- New notes give sources for TikTok's 100-character ad text maximum and both platforms' daily budget floors.

---

## License

- Code (`src/`): **MIT License** ([`LICENSE`](./LICENSE)).
- Reference benchmark datasets (`specs/`): **CC BY 4.0** — free to reuse in agency tools, scripts, and research with attribution to Gulf Ad Studio and the underlying primary sources.
