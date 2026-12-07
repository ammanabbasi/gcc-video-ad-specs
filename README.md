# GCC Short-Form Video Ad Specs & Utilities (`gcc-video-ad-specs`)

Open-source JSON specifications and zero-dependency TypeScript helpers for vertical (`9:16`, `1080 × 1920`) paid-social video advertising across the six Gulf Cooperation Council (**GCC**) markets: **Saudi Arabia (`SA`), United Arab Emirates (`AE`), Qatar (`QA`), Kuwait (`KW`), Bahrain (`BH`), and Oman (`OM`)**.

Maintained by **[Gulf Ad Studio](https://www.gulfadstudio.com)** — an AI video ad studio built for GCC businesses and agencies.

---

## Free Interactive Browser Tools (No Login Required)

Want to test a video or build WhatsApp ad links without writing code? Use our free, zero-upload browser tools:

- **[9:16 Safe Zone Checker (TikTok, Instagram Reels & Snapchat)](https://www.gulfadstudio.com/tools/safe-zone-checker)** — Drop any local `1080 × 1920` MP4/MOV/image in your browser (files never upload) and inspect live exclusion overlays + Arabic RTL lower-third fit.
- **[GCC WhatsApp (`wa.me`) & UTM Ad Link Builder](https://www.gulfadstudio.com/tools/whatsapp-ad-link-generator)** — Validate all 6 GCC calling codes (`+966`, `+971`, `+974`, `+965`, `+973`, `+968`), auto-strip erroneous local trunk zeros (`+966 05...`), copy EN/AR Meta CTWA quick-reply icebreakers, and build Snapchat/TikTok/Meta UTM links.
- **[2026–2027 GCC Short-Form Video Ad Benchmarks Dataset (CC BY 4.0)](https://www.gulfadstudio.com/guides/gcc-short-form-video-ad-benchmarks-2026-2027)** — Compiled DataReportal Digital 2026 6-GCC Snapchat (37.55M) & Instagram (34.85M) reach, safe-zone specs, 6-currency production cost benchmarks, and 2027 seasonal planning dates.

---

## What's Included

| File | Description |
| :--- | :--- |
| [`specs/safe-zones-9x16.json`](./specs/safe-zones-9x16.json) | Exact `1080 × 1920` pixel and percentage exclusion margins for TikTok In-Feed, Instagram Reels, Snapchat Top Snap, and the **Universal 3-App GCC Safe Box (`842 × 1170 px`)**. |
| [`specs/gcc-markets.json`](./specs/gcc-markets.json) | All 6 GCC markets: ISO2 code, E.164 calling code, national number lengths & regex, currency, IANA timezone, official weekend days (`AE` Sat–Sun vs. `SA/QA/KW/BH/OM` Fri–Sat), spoken dialect, and civic holidays. |
| [`specs/gcc-2027-holidays.json`](./specs/gcc-2027-holidays.json) | 2027 seasonal commercial calendar (projected Ramadan 2027 overlap with Saudi Founding Day and Kuwait National & Liberation Days, Eid Al-Fitr 2027, Oman National Day moved to Nov 20–21 under Royal Decree 15/2025, UAE Commemoration Day no-sale note). |
| [`specs/meta-srt-locales.json`](./specs/meta-srt-locales.json) | Official Meta Ads Manager UTF-8 `.srt` subtitle filename rules (`filename.ar_SA.srt`, `filename.en_US.srt`). |
| [`src/whatsapp-link.ts`](./src/whatsapp-link.ts) | Standalone TypeScript helper converting Arabic-Indic digits (`٠١٢٣`), repairing invalid GCC trunk zeros (`+966 05...` -> `9665...`), and generating verified `https://wa.me/...` and platform UTM URLs. |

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

## GCC WhatsApp E.164 Validation Example

```ts
import { buildGccWaMeLink, buildPlatformUtmUrl } from "./src/whatsapp-link";

// Automatically normalizes Arabic-Indic digits and strips the invalid "+966 05..." trunk zero
const wa = buildGccWaMeLink(
  "+966 ٠٥٠ 123 4567",
  "SA",
  "السلام عليكم، شفت إعلان الفيديو وأبغى أستفسر عن العرض.",
);
// => "https://wa.me/966501234567?text=..."

// Build a clean Snapchat Web View Swipe-Up URL with UTM attribution
const snapUrl = buildPlatformUtmUrl("https://yourstore.com/offer", {
  source: "snapchat",
  medium: "paid_social",
  campaign: "ramadan_2027_9x16",
  content: "top_snap_ar",
});
```

---

## Primary Data Sources & Attribution

- **Audience reach:** DataReportal Digital 2026 country reports for Saudi Arabia, UAE, Kuwait, Oman, Qatar, and Bahrain (late-2025 platform ad-tool estimates).
- **Platform specs & minimums:** Meta Business Help (`.srt` filename convention), Snapchat Business Help (Top Snap specs & USD 5/day minimum), TikTok Ads Manager Help (In-Feed specs & daily budget minimums).
- **GCC civic dates:** Verified against official decrees including Oman Royal Decree 15/2025 (National Day moved to 20–21 November) and UAE official holiday naming (Eid Al Etihad, 2 December; Commemoration Day, 30 November).

---

## License

- Code (`src/`): **MIT License** ([`LICENSE`](./LICENSE)).
- Reference benchmark datasets (`specs/`): **CC BY 4.0** — free to reuse in agency tools, scripts, and research with attribution to Gulf Ad Studio and the underlying primary sources.
