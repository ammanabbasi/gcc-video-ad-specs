# GCC Short-Form Video Ad Specs & Utilities (`gcc-video-ad-specs`)

Open-source JSON specifications and zero-dependency TypeScript helpers for vertical (`9:16`, `1080 × 1920`) paid-social video advertising across the six Gulf Cooperation Council (**GCC**) markets: **Saudi Arabia (`SA`), United Arab Emirates (`AE`), Qatar (`QA`), Kuwait (`KW`), Bahrain (`BH`), and Oman (`OM`)**.

Maintained by **[Gulf Ad Studio](https://www.gulfadstudio.com)**, an online tool that turns product photos or a store link into a short video ad in Gulf Arabic or English. The first ad is free, then a video costs from 17 QAR, with no subscription ([For agencies](https://www.gulfadstudio.com/agencies) · [العربية](https://www.gulfadstudio.com/ar)).

---

## 7 Free Interactive GCC Ad Tools (Zero Login, Browser-Only)

Use our free, zero-upload browser utilities built on these specifications. Since 18 December 2026 the site's Safe Zone Checker and approval sandbox draw, and its benchmarks guide quotes, the platforms' own figures: Meta's Reels ad specs (14% top, 35% bottom, 6% each side) and TikTok's In-Feed templates (`240 px` top, `660 px` bottom, `120 px` each side, and a `180 px` button column that makes the button side `300 px` from `y 840` down, on the right in the standard template and on the left in the Arabic one; the overlays draw both). Since 29 December 2026 they also draw Snapchat's own figures (10% top, 35% bottom, 6% each side, and 15% on the right within the lowest 45% of the frame) instead of our earlier estimate. The checker's All 3 overlay is the `combinedOfficialArea` described below.

- **[9:16 Safe Zone Checker + 1080×1920 PNG Templates](https://www.gulfadstudio.com/tools/safe-zone-checker)** ([العربية](https://www.gulfadstudio.com/ar/tools/safe-zone-checker)) — Drop any local `1080 × 1920` MP4/MOV/image in your browser (never uploaded), inspect TikTok/Reels/Snapchat overlays + Arabic RTL lower-third fit, and download transparent `1080 × 1920` PNG overlays for CapCut, Premiere Pro, or Canva.
- **[GCC WhatsApp (`wa.me`), QR Code & UTM Ad Link Builder](https://www.gulfadstudio.com/tools/whatsapp-ad-link-generator)** ([العربية](https://www.gulfadstudio.com/ar/tools/whatsapp-ad-link-generator)) — Validate all 6 GCC calling codes (`+966`, `+971`, `+974`, `+965`, `+973`, `+968`), auto-strip erroneous local trunk zeros (`+966 05...`), download scannable SVG/PNG QR codes, copy EN/AR Meta CTWA quick-reply icebreakers, and build platform UTM links.
- **[2027 GCC Campaign Calendar & `.ics` Launch Planner](https://www.gulfadstudio.com/tools/gcc-campaign-calendar)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-campaign-calendar)) — Filter late-2026 & full-2027 Hijri and civic occasions across all 6 GCC countries (including Ramadan 2027 + Saudi Founding Day overlap) with backwards `-21d`/`-14d`/`-7d` milestones and 1-click `.ics` calendar downloads.
- **[GCC Ad Compliance, Claim & Khaleeji Dialect Checker](https://www.gulfadstudio.com/tools/gcc-ad-compliance-checker)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-ad-compliance-checker)) — Deterministic EN/AR pre-flight scanner for risky claims, stiff MSA / cross-GCC dialect slips, Arabic calques, and Country × Vertical permit checklists (KSA MoC/Mawthooq/SFDA/MOH/Fal, UAE National Media Authority (formerly UAE Media Council)/DHA/DLD Trakheesi, Qatar MOCI).
- **[GCC Video Ad Cost, Break-Even ROAS & Agency Retainer Calculator](https://www.gulfadstudio.com/tools/gcc-ad-roas-calculator)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-ad-roas-calculator)) — 6-GCC + USD Salla/Zid/Shopify unit economics (VAT incl. SA 15% & BH 10% NBR, payment/BNPL/COD drag, Snap & TikTok minimums) plus an Agency Retainer & Margin tab.
- **[Arabic RTL `.srt`/`.vtt` BiDi Fixer + 24 GCC Ad Hooks](https://www.gulfadstudio.com/tools/arabic-srt-subtitle-fixer)** ([العربية](https://www.gulfadstudio.com/ar/tools/arabic-srt-subtitle-fixer)) — Fix flipped Arabic punctuation for CapCut/Premiere/Meta (`U+202B`/`U+202C` + UTF-8 BOM), export Meta-named `ad.ar_AR.srt` / `ad.en_US.srt` caption files and `.vtt`, check 15s/30s spoken pacing, and customize 24 opening lines in Gulf dialects and simple Standard Arabic.
- **[Interactive White-Label Client Approval Sandbox](https://www.gulfadstudio.com/tools/client-approval-demo)** ([العربية](https://www.gulfadstudio.com/ar/tools/client-approval-demo)) — Preview Gulf Ad Studio's no-login agency review experience with custom agency name, safe-zone toggles, and 1-tap Approve / Request Changes simulation.
- **[2026–2027 GCC Short-Form Video Ad Benchmarks Dataset (CC BY 4.0)](https://www.gulfadstudio.com/guides/gcc-short-form-video-ad-benchmarks-2026-2027)** — Snapchat (38.83M) and Instagram (36.00M) potential ad reach added up from DataReportal's Digital 2027 reports for the six GCC countries (late-2026 platform ad-tool data; the totals add six reports, so they are not a count of distinct people), safe-zone specs, 6-currency production cost benchmarks, and 2027 seasonal planning dates.

---

## What's Included (`v3.2.0`)

| File | Description |
| :--- | :--- |
| [`specs/safe-zones-9x16.json`](./specs/safe-zones-9x16.json) | `1080 × 1920` pixel and percentage margins: Meta's published Instagram Reels figures (14% top, 35% bottom, 6% each side), TikTok's own In-Feed templates (standard and Arabic right-to-left) and the figures on Snapchat's safe-zones page (10% top, 35% bottom, 6% each side, 15% on the right low in the frame), plus our older 3-app box (`842 × 1170 px`, a working estimate that does not clear the platforms' figures), and the area that clears all of the platforms' figures. |
| [`specs/gcc-markets.json`](./specs/gcc-markets.json) | All 6 GCC markets: ISO2 code, E.164 calling code, national number lengths & regex, currency, standard VAT rate (Saudi Arabia 15%, Bahrain 10%, the United Arab Emirates and Oman 5%, Qatar and Kuwait 0%), IANA timezone, official weekend days, spoken dialect, Snapchat and Instagram potential ad reach from DataReportal's Digital 2027 reports (late-2026 platform ad-tool data), and civic holidays. |
| [`specs/gcc-2027-holidays.json`](./specs/gcc-2027-holidays.json) | 2027 seasonal commercial calendar (projected Ramadan 2027 overlap with Saudi Founding Day and Kuwait National & Liberation Days, Hag Al Laila and the mid-Ramadan children's nights, Eid Al-Fitr and Eid Al-Adha 2027, Oman National Day moved to Nov 20–21 under Royal Decree 15/2025 with its 2027 days off on Nov 24–25, UAE Commemoration Day no-sale note). |
| [`specs/gcc-ad-compliance-permits.json`](./specs/gcc-ad-compliance-permits.json) | Informational 6-GCC × regulated vertical permit authority matrix (MoC, GAMR Mawthooq, SFDA, MOH, REGA Fal, UAE National Media Authority (formerly UAE Media Council), DHA, DLD Trakheesi, Abu Dhabi Madhmoun, Qatar MOCI, NHRA, Oman MOCIIP/CPA), with source links where we have read one. |
| [`specs/gcc-platform-ad-specs.json`](./specs/gcc-platform-ad-specs.json) | Ad-copy lengths (Meta's recommended `44`-character Reels primary text, TikTok's `100`-character ad text maximum, Snapchat's `32`-character brand name and `34`-character headline), video file requirements (Meta recommends `1440 × 2560` for Reels ads), 15s/30s voiceover pacing targets, daily budget floors (Snapchat from `$5/day`, `$20–50/day` recommended; TikTok ad groups above `$20/day`), Snapchat's ad review time, and 6-GCC VAT rates. |
| [`specs/meta-srt-locales.json`](./specs/meta-srt-locales.json) | Meta's `.srt` caption filename rule: `filename.ar_AR.srt` for Arabic (the only Arabic code on Meta's list) and `filename.en_US.srt` for US English. |
| [`src/whatsapp-link.ts`](./src/whatsapp-link.ts) | Standalone TypeScript helper converting Arabic-Indic digits (`٠١٢٣`), repairing invalid GCC trunk zeros (`+966 05...` -> `9665...`), and generating verified `https://wa.me/...` and platform UTM URLs. |
| [`src/arabic-srt-bidi.ts`](./src/arabic-srt-bidi.ts) | Standalone TypeScript helper fixing reversed Arabic RTL punctuation (`RLE`/`PDF`/`LRM`/`RLM` + optional UTF-8 BOM), diacritic-stripped spoken word counting, and Meta `.srt` locale filenames. |

---

## `1080 × 1920` Safe-Zone Summary

Meta publishes figures for Instagram Reels: leave at least 14% of the top, 35% of the bottom and 6% of each side free of text, logos and other key elements. TikTok publishes downloadable In-Feed safe-zone templates, and the TikTok rows below are measured from them: at `1080 × 1920` they keep `240 px` clear at the top, `660 px` at the bottom and `120 px` on each side, plus a `180 px` button column that makes the button side `300 px` from `y 840` down. The column is on the right in the standard template and on the left in the Arabic right-to-left template. TikTok tells every region except "the Arabic region" (which it does not define) to use the standard file, so for Gulf campaigns the area that clears both templates is the safe choice. These are TikTok's templates for ads without anchors; TikTok publishes separate ones for ads with anchors and says the safe zone also depends on the ad caption's length and any added formats, so check your own ad against them before you launch. Snapchat's safe-zones page shows a diagram in percentages: keep 10% clear at the top, 35% at the bottom and 6% on each side, and 15% on the right within the lowest 45% of the frame. Only the 3-app row is our working estimate. Check the Safe Zone toggle in Snapchat Ads Manager before you launch.

To clear Meta's Reels figures, both TikTok templates and Snapchat's figures in one export, keep headlines, prices, logos and calls to action **between `y 269` and `y 1248`, and between `x 300` and `x 780` below `y 840` (`x 120` to `x 960` above it)**: `combinedOfficialArea` in the JSON. Arabic lines start on the right: below `y 840`, keep them left of `x 780` for the standard template; in the Arabic template the button column is on the left (`x 120` to `x 300`), where long Arabic lines end. None of the three leaves room in the bottom third of the frame, so place lower-thirds above `y 1248`. Our working 3-app box (`842 × 1170 px`) is an older estimate; the Safe Zone Checker drew it as its All 3 overlay until 18 December 2026. Its margins are thinner than Meta's at the top and bottom, and thinner than TikTok's at the bottom, on the left and on the button side below `y 840`, so it does not clear either platform's figures.

| Placement | Top Clear | Bottom Clear | Right Clear | Left Clear | Safe Box |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **3-app box** (our older estimate; does not clear Meta's or TikTok's figures) | `250 px` (13%) | `500 px` (26%) | `173 px` (16%) | `65 px` (6%) | `842 × 1170 px` (x 65–907) |
| **TikTok In-Feed, standard** (TikTok's template) | `240 px` (12.5%) | `660 px` (34.4%) | `300 px` (27.8%) from `y 840` down, `120 px` above | `120 px` (11.1%) | `660 × 1020 px` (x 120–780) |
| **TikTok In-Feed, Arabic RTL** (TikTok's template) | `240 px` (12.5%) | `660 px` (34.4%) | `120 px` (11.1%) | `300 px` (27.8%) from `y 840` down, `120 px` above | `660 × 1020 px` (x 300–960) |
| **Instagram Reels / Meta** (Meta's published figures) | `269 px` (14%) | `672 px` (35%) | `65 px` (6%) | `65 px` (6%) | `950 × 979 px` (x 65–1015) |
| **Snapchat Ads (Top Snap)** (Snapchat's diagram) | `192 px` (10%) | `672 px` (35%) | `162 px` (15%) from `y 1056` down, `65 px` above | `65 px` (6%) | `853 × 1056 px` (x 65–918) |

Reels pixels apply Meta's percentages to `1080 × 1920`, rounded. If a Reels ad carries a disclaimer, Meta asks for the bottom 40% (`768 px`) to stay clear. TikTok's template files are 4× exports (`2880 × 5120`) labelled in `720 × 1280` units (160 px top, 440 px bottom, 80 px sides, a 120 × 720 px column); the TikTok rows multiply those by 1.5. The templates mark the sides in blue and the top, the bottom and the column in pink, with no legend: we treat all of it as keep-clear and read the column as the action buttons. The TikTok safe boxes treat the button side as `300 px` for their full height.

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

- **Audience reach:** DataReportal's Digital 2027 reports for [Saudi Arabia](https://datareportal.com/reports/digital-2027-saudi-arabia), [the United Arab Emirates](https://datareportal.com/reports/digital-2027-united-arab-emirates), [Kuwait](https://datareportal.com/reports/digital-2027-kuwait), [Oman](https://datareportal.com/reports/digital-2027-oman), [Qatar](https://datareportal.com/reports/digital-2027-qatar) and [Bahrain](https://datareportal.com/reports/digital-2027-bahrain), published 4–5 November 2026: Snapchat and Instagram potential ad reach, from the platforms' ad tools in late 2026. DataReportal stresses that ad reach is not the same as monthly active users, and totals across the six countries add six reports, so they are not a count of distinct people.
- **Platform specs & minimums:**
  - Meta: [Instagram Reels ad specs](https://www.facebook.com/business/ads-guide/update/video/instagram-reels) (14% top, 35% bottom, 6% each side; 44-character primary text and `1440 × 2560 px` recommended); [captions for video ads](https://www.facebook.com/business/help/1675722002698686) and the [`.srt` naming convention](https://www.facebook.com/help/1528795707381162) (case-sensitive language and country codes; Arabic is `ar_AR`); [safe zones and Reels disclaimers](https://www.facebook.com/business/help/980593475366490).
  - Snapchat: [Single Image or Video (Top Snap) specs](https://businesshelp.snapchat.com/s/article/top-snap-specs?language=en_US) (brand name up to 32 characters, headline up to 34); [cost of Snapchat ads](https://businesshelp.snapchat.com/s/article/cost?language=en_US) (daily budget from USD 5); [ads pricing](https://forbusiness.snapchat.com/advertising/pricing) (USD 20 to 50 a day recommended); [ad review](https://businesshelp.snapchat.com/s/article/ad-review?language=en_US) (most ads within 8 hours, some longer); [safe zones](https://businesshelp.snapchat.com/s/article/safe-zones?language=en_US) (diagram with 10% top, 35% bottom, 6% sides and 15% on the right low in the frame, read 29 December 2026; Safe Zone toggle in Ads Manager).
  - TikTok: [In-Feed ad specs and downloadable safe-zone templates](https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads) (standard and Arabic right-to-left; the TikTok rows are measured from them); [video ad specifications](https://ads.tiktok.com/help/article/video-ads-specifications?lang=en) (at least 540 × 960, up to 10 minutes and 500 MB); [About daily budgets](https://ads.tiktok.com/resources/help/article/about-daily-budgets) (ad group budgets must exceed USD 20 a day); [ad preview page](https://ads.tiktok.com/standalone-preview/home) (ad text up to 100 characters, 4–60 recommended).
- **Safe-zone pixel bands for the older 3-app box:** our working estimate, not an official platform spec.
- **GCC civic dates & VAT:** Verified against official decrees including Oman Royal Decree 15/2025 (National Day moved to 20–21 November; [2027 days off](https://timesofoman.com/article/180736-oman-announces-public-holidays-for-2027) on 24–25 November), Bahrain NBR 10% standard VAT (2022), and UAE official holiday naming (Eid Al Etihad, 2 December; Commemoration Day, 30 November).

---

## Changelog

**v3.2.0 (30 December 2026): permits, 2027 dates and platform figures brought in line with the site**

No field was removed or renamed.

- `gcc-2027-holidays.json`: Ramadan 2027 is projected to start on `2027-02-08` (1 Ramadan 1448 in the Umm al-Qura calendar), not `2027-02-07`. The end date and Eid Al-Fitr were already right. Dates remain subject to each country's moon sighting.
- `safe-zones-9x16.json`: the 3-app box's `combinedAreaNote` now says what `combinedOfficialArea` itself has said since v3.1.0: the area also clears Snapchat's figures. The Snapchat note adds that Snapchat shows no separate Arabic version. No figure changed.
- `gcc-2027-holidays.json`, new events: the holiday for the Sultan's Accession Day in Oman (14 January), Hag Al Laila in the UAE (projected 22 January), the mid-Ramadan children's nights in Qatar, Kuwait, Bahrain and Oman (projected 21 February), the Day of Arafah (projected 15 May) and Eid Al-Adha (projected 16 May).
- `gcc-2027-holidays.json`, Oman National Day: the day is still 20–21 November, and the new `publicHolidayDates` gives the announced days off in 2027, 24 and 25 November.
- `gcc-2027-holidays.json`, notes: new optional `dateNote` and `sources` fields, a `projectedEnd` for Eid Al-Fitr (11 March), and a note that Eid Al-Fitr may fall on 10 March and that Sunday 19 December may be a day off in Qatar. The Ramadan guidance no longer says that views shift to 22:00–02:00: we have not measured that. It now suggests 22:00 as a first time to test.
- `gcc-ad-compliance-permits.json`, paid promotion: Oman's licence for people who promote for others (Decision 619/2022) and Kuwait's new media law (Decree-Law 102 of 2026, due to take effect in April 2027) are new `paidCreators` entries. The UAE permit now names the National Media Authority, which replaced the UAE Media Council on 1 January 2026.
- `gcc-ad-compliance-permits.json`, property and discounts: in Saudi Arabia a broker needs a REGA license for each property ad, with its number in the ad; Dubai's permit number and Madmoun QR code belong on the ad itself; Abu Dhabi's Madhmoun permit and the ADGM permit are added; Qatar's discount license names Ministerial Decision No. 311 of 2018. A new `sources` list per country links the pages behind these entries.
- `gcc-platform-ad-specs.json`: new `verticalVideoFile` (size, length and file limits; Meta recommends 1440 × 2560 px for Reels ads), `recommendedDailySpendUsd` (Snapchat: USD 20 to 50) and `adReviewTime` (Snapchat: most ads within 8 hours). The TikTok budget note now says that a campaign budget is optional, and links TikTok's daily-budget and FAQ pages.
- `gcc-markets.json`: a new `weekendNote` for the UAE (Sharjah's government has Friday to Sunday off), and Oman's National Day note mentions the 2027 days off.
- README: the subtitle tool has 24 opening lines in Gulf dialects and simple Standard Arabic, not 24 Khaleeji lines.
- `schemaVersion` in every changed file is now `3.2.0`, the release number.

**v3.1.0 (29 December 2026): Snapchat's own figures**

- `snapchat_top_snap` now follows the diagram on Snapchat's safe-zones page instead of our estimate. It was `192 px` top, `365 px` bottom and `54 px` each side; it is now `192 px` top, `672 px` bottom, `65 px` left and `162 px` right (from `y 1056` down; `65 px` above it), with a safe box of `853 × 1056 px` at `x 65–918`. If you placed text or a button with the old bottom figure, move it up: 365 px was too small.
- New `buttonColumn` on the Snapchat placement. `combinedOfficialArea` is unchanged and also clears Snapchat's figures.

**v3.0.0 (18 December 2026): Digital 2027 reach, and what the checker draws now**

- Breaking: in `gcc-markets.json`, each market's `dataReportalDigital2026` is replaced by `dataReportalDigital2027`, with Snapchat and Instagram potential ad reach from DataReportal's Digital 2027 reports (published 4–5 November 2026; late-2026 platform ad-tool data) and each report's `reportUrl`. A new top-level `adReachNote` explains the figures. The six-country totals are now `38.83M` on Snapchat (was `37.55M`) and `36.00M` on Instagram (was `34.85M`); they add six reports, so they are not a count of distinct people.
- `safe-zones-9x16.json`: `checkerNote` now describes what the Safe Zone Checker and the approval sandbox have drawn since 18 December 2026 (Meta's Reels figures, TikTok's In-Feed templates, our Snapchat estimate and, in the checker, `combinedOfficialArea` as the All 3 overlay) instead of saying they still draw our earlier estimates. No placement figures changed.
- README: the tools note, the benchmarks entry, the `gcc-markets.json` row, the 3-app box note and the audience-reach sources match these changes.

**v2.1.0 (17 December 2026): TikTok's own figures**

- `tiktok_in_feed` now follows TikTok's standard In-Feed safe-zone template instead of our estimate. It was `211 px` top, `500 px` bottom, `162 px` right and `65 px` left; it is now `240 px` top, `660 px` bottom, `300 px` right (a `180 px` button column from `y 840` down; `120 px` above it) and `120 px` left, with a safe box of `660 × 1020 px` at `x 120–780`.
- New placement `tiktok_in_feed_arabic_rtl` follows TikTok's Arabic right-to-left template: the same figures with the button column on the left, safe box at `x 300–960`.
- New fields: top-level `combinedOfficialArea` (the area that clears Meta's Reels figures and both TikTok templates); `xPx` and `yPx` on every `safeBox`; `buttonColumn` and `templateFigures720x1280` on both TikTok placements; and on the 3-app box, `meetsTikTokTemplates: false`, `tiktokTemplateNote` and `combinedAreaNote`.
- Updated text: the top-level `note` and `checkerNote`; the 3-app box's `label` and `rtlArabicNote`; and `tiktok_in_feed`'s `label`, `bandsBasis` and `officialTemplates.note`.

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
