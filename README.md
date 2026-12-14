# GCC Short-Form Video Ad Specs & Utilities (`gcc-video-ad-specs`)

Open-source JSON specifications and zero-dependency TypeScript helpers for vertical (`9:16`, `1080 × 1920`) paid-social video advertising across the six Gulf Cooperation Council (**GCC**) markets: **Saudi Arabia (`SA`), United Arab Emirates (`AE`), Qatar (`QA`), Kuwait (`KW`), Bahrain (`BH`), and Oman (`OM`)**.

Maintained by **[Gulf Ad Studio](https://www.gulfadstudio.com)** — a pay-per-campaign bilingual Arabic & English video ad studio built for GCC businesses and agencies ([For Agencies](https://www.gulfadstudio.com/agencies) · [العربية](https://www.gulfadstudio.com/ar)).

---

## 7 Free Interactive GCC Ad Tools (Zero Login, Browser-Only)

Use our free, zero-upload browser utilities built directly on these specifications:

- **[9:16 Safe Zone Checker + 1080×1920 PNG Templates](https://www.gulfadstudio.com/tools/safe-zone-checker)** ([العربية](https://www.gulfadstudio.com/ar/tools/safe-zone-checker)) — Drop any local `1080 × 1920` MP4/MOV/image in your browser (never uploaded), inspect TikTok/Reels/Snapchat overlays + Arabic RTL lower-third fit, and download transparent `1080 × 1920` PNG overlays for CapCut, Premiere Pro, or Canva.
- **[GCC WhatsApp (`wa.me`), QR Code & UTM Ad Link Builder](https://www.gulfadstudio.com/tools/whatsapp-ad-link-generator)** ([العربية](https://www.gulfadstudio.com/ar/tools/whatsapp-ad-link-generator)) — Validate all 6 GCC calling codes (`+966`, `+971`, `+974`, `+965`, `+973`, `+968`), auto-strip erroneous local trunk zeros (`+966 05...`), download scannable SVG/PNG QR codes, copy EN/AR Meta CTWA quick-reply icebreakers, and build platform UTM links.
- **[2027 GCC Campaign Calendar & `.ics` Launch Planner](https://www.gulfadstudio.com/tools/gcc-campaign-calendar)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-campaign-calendar)) — Filter late-2026 & full-2027 Hijri and civic occasions across all 6 GCC countries (including Ramadan 2027 + Saudi Founding Day overlap) with backwards `-21d`/`-14d`/`-7d` milestones and 1-click `.ics` calendar downloads.
- **[GCC Ad Compliance, Claim & Khaleeji Dialect Checker](https://www.gulfadstudio.com/tools/gcc-ad-compliance-checker)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-ad-compliance-checker)) — Deterministic EN/AR pre-flight scanner for risky claims, stiff MSA / cross-GCC dialect slips, Arabic calques, and Country × Vertical permit checklists (KSA MoC/Mawthooq/SFDA/MOH/Fal, UAE Media Council/DHA/DLD Trakheesi, Qatar MOCI).
- **[GCC Video Ad Cost, Break-Even ROAS & Agency Retainer Calculator](https://www.gulfadstudio.com/tools/gcc-ad-roas-calculator)** ([العربية](https://www.gulfadstudio.com/ar/tools/gcc-ad-roas-calculator)) — 6-GCC + USD Salla/Zid/Shopify unit economics (VAT incl. SA 15% & BH 10% NBR, payment/BNPL/COD drag, Snap & TikTok minimums) plus an Agency Retainer & Margin tab.
- **[Arabic RTL `.srt`/`.vtt` BiDi Fixer + 6-Dialect GCC Hook Vault](https://www.gulfadstudio.com/tools/arabic-srt-subtitle-fixer)** ([العربية](https://www.gulfadstudio.com/ar/tools/arabic-srt-subtitle-fixer)) — Fix flipped Arabic punctuation for CapCut/Premiere/Meta (`U+202B`/`U+202C` + UTF-8 BOM), export Meta-compliant `ad.ar_SA.srt` / `ad.en_US.srt` / `.vtt`, check 15s/30s spoken pacing, and customize 24 Khaleeji hooks.
- **[Interactive White-Label Client Approval Sandbox](https://www.gulfadstudio.com/tools/client-approval-demo)** ([العربية](https://www.gulfadstudio.com/ar/tools/client-approval-demo)) — Preview Gulf Ad Studio's no-login agency review experience with custom agency name, safe-zone toggles, and 1-tap Approve / Request Changes simulation.
- **[2026–2027 GCC Short-Form Video Ad Benchmarks Dataset (CC BY 4.0)](https://www.gulfadstudio.com/guides/gcc-short-form-video-ad-benchmarks-2026-2027)** — Compiled DataReportal Digital 2026 6-GCC Snapchat (37.55M) & Instagram (34.85M) reach, safe-zone specs, 6-currency production cost benchmarks, and 2027 seasonal planning dates.

---

## What's Included (`v1.1.0`)

| File | Description |
| :--- | :--- |
| [`specs/safe-zones-9x16.json`](./specs/safe-zones-9x16.json) | Exact `1080 × 1920` pixel and percentage exclusion margins for TikTok In-Feed, Instagram Reels, Snapchat Top Snap, and the **Universal 3-App GCC Safe Box (`842 × 1170 px`)**. |
| [`specs/gcc-markets.json`](./specs/gcc-markets.json) | All 6 GCC markets: ISO2 code, E.164 calling code, national number lengths & regex, currency, standard VAT rate (`SA 15%`, `BH 10%`, `AE/OM 5%`, `QA/KW 0%`), IANA timezone, official weekend days, spoken dialect, and civic holidays. |
| [`specs/gcc-2027-holidays.json`](./specs/gcc-2027-holidays.json) | 2027 seasonal commercial calendar (projected Ramadan 2027 overlap with Saudi Founding Day and Kuwait National & Liberation Days, Eid Al-Fitr 2027, Oman National Day moved to Nov 20–21 under Royal Decree 15/2025, UAE Commemoration Day no-sale note). |
| [`specs/gcc-ad-compliance-permits.json`](./specs/gcc-ad-compliance-permits.json) | Informational 6-GCC × regulated vertical permit authority matrix (MoC, GAMR Mawthooq, SFDA, MOH, REGA Fal, UAE Media Council, DHA, DLD Trakheesi, Qatar MOCI, NHRA, CPA). |
| [`specs/gcc-platform-ad-specs.json`](./specs/gcc-platform-ad-specs.json) | Meta/TikTok/Snapchat ad-copy character limits (`125`/`100`/`25`/`34`), 15s/30s voiceover pacing targets, Snap (`$5/day`) & TikTok (`$20/day`) daily spend minimums, and 6-GCC VAT rates. |
| [`specs/meta-srt-locales.json`](./specs/meta-srt-locales.json) | Official Meta Ads Manager UTF-8 `.srt` subtitle filename rules (`filename.ar_SA.srt`, `filename.en_US.srt`). |
| [`src/whatsapp-link.ts`](./src/whatsapp-link.ts) | Standalone TypeScript helper converting Arabic-Indic digits (`٠١٢٣`), repairing invalid GCC trunk zeros (`+966 05...` -> `9665...`), and generating verified `https://wa.me/...` and platform UTM URLs. |
| [`src/arabic-srt-bidi.ts`](./src/arabic-srt-bidi.ts) | Standalone TypeScript helper fixing reversed Arabic RTL punctuation (`RLE`/`PDF`/`LRM`/`RLM` + optional UTF-8 BOM), diacritic-stripped spoken word counting, and Meta `.srt` locale filenames. |

---

## Universal `1080 × 1920` GCC Safe-Zone Summary

Keep headlines, prices, logos, and **Arabic RTL lower-thirds** (which start on the right edge where TikTok/Reels action icons sit) inside the **`842 × 1170 px`** center box so one export works cleanly across all three GCC short-video feeds:

| Placement | Top Clear | Bottom Clear | Right Rail | Left Margin | Safe Center Box |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Universal 3-App GCC Box** | `250 px` (13%) | `500 px` (26%) | `173 px` (16%) | `65 px` (6%) | **`842 × 1170 px`** |
| **TikTok In-Feed Ads** | `211 px` (11%) | `500 px` (26%) | `162 px` (15%) | `65 px` (6%) | `853 × 1209 px` |
| **Instagram Reels / Meta** | `250 px` (13%) | `422 px` (22%) | `173 px` (16%) | `65 px` (6%) | `842 × 1248 px` |
| **Snapchat Ads (Top Snap)** | `192 px` (10%) | `365 px` (19%) | `54 px` (5%) | `54 px` (5%) | `972 × 1363 px` |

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
const file = metaSubtitleFilename("ramadan-offer", "ar_SA"); // => "ramadan-offer.ar_SA.srt"
```

---

## Primary Data Sources & Attribution

- **Audience reach:** DataReportal Digital 2026 country reports for Saudi Arabia, UAE, Kuwait, Oman, Qatar, and Bahrain (late-2025 platform ad-tool estimates).
- **Platform specs & minimums:** Meta Business Help (`.srt` filename convention), Snapchat Business Help (Top Snap specs & USD 5/day minimum), TikTok Ads Manager Help (In-Feed specs & daily budget minimums).
- **GCC civic dates & VAT:** Verified against official decrees including Oman Royal Decree 15/2025 (National Day moved to 20–21 November), Bahrain NBR 10% standard VAT (2022), and UAE official holiday naming (Eid Al Etihad, 2 December; Commemoration Day, 30 November).

---

## License

- Code (`src/`): **MIT License** ([`LICENSE`](./LICENSE)).
- Reference benchmark datasets (`specs/`): **CC BY 4.0** — free to reuse in agency tools, scripts, and research with attribution to Gulf Ad Studio and the underlying primary sources.
