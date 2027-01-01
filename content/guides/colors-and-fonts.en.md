---
seoTitle: 'DGA Platforms Code colors, fonts, and spacing (hex values and CSS variables)'
description: 'The Platforms Code palette in hex: Saudi green #1B8354, grays, and status colors, plus IBM Plex Sans Arabic sizes, radius, and spacing, ready as CSS variables.'
lead: 'The main color is Saudi green, #1B8354. The font is IBM Plex Sans Arabic. This page lists the values, and the CSS variable for each one.'
updated: '2027-01-02'
---

## Green and gray {#palette}

Primary buttons, selected controls, and focus accents use green 600, `#1B8354`. Hover uses 700 and press uses 900. Main text is `#161616`.

Each step has a CSS variable: `--ddga-sa-600` for green and `--ddga-gray-600` for gray.

| Step | Saudi green | Gray      |
| ---- | ----------- | --------- |
| 25   | `#F7FDF9`   | `#FCFCFD` |
| 50   | `#F3FCF6`   | `#F9FAFB` |
| 100  | `#DFF6E7`   | `#F3F4F6` |
| 200  | `#B8EACB`   | `#E5E7EB` |
| 300  | `#88D8AD`   | `#D2D6DB` |
| 400  | `#54C08A`   | `#9DA4AE` |
| 500  | `#25935F`   | `#6C737F` |
| 600  | `#1B8354`   | `#4D5761` |
| 700  | `#166A45`   | `#384250` |
| 800  | `#14573A`   | `#1F2A37` |
| 900  | `#104631`   | `#111927` |
| 950  | `#092A1E`   | `#0D121C` |

## Status colors {#status}

| Status      | Text (700) | Fill (600) | Light background (50) | CSS variable         |
| ----------- | ---------- | ---------- | --------------------- | -------------------- |
| Success     | `#067647`  | `#079455`  | `#ECFDF3`             | `--ddga-success-700` |
| Error       | `#B42318`  | `#D92D20`  | `#FEF3F2`             | `--ddga-error-700`   |
| Warning     | `#B54708`  | `#DC6803`  | `#FFFAEB`             | `--ddga-warning-700` |
| Information | `#175CD3`  | `#1570EF`  | `#EFF8FF`             | `--ddga-info-700`    |

Never use color alone to show a status. Add an icon or a word, because some people can't tell red from green.

## Fonts and sizes {#type}

Platforms Code uses IBM Plex Sans Arabic for Arabic and Latin text, in four weights: 400, 500, 600, and 700. The DGA typography page also describes the Saudi font (الخط السعودي), which the Ministry of Culture licenses.

| Style       | Size on desktop | Line height | Size on mobile |
| ----------- | --------------- | ----------- | -------------- |
| Display 2xl | 72px            | 90px        | 48px           |
| Display xl  | 60px            | 72px        | 40px           |
| Display lg  | 48px            | 60px        | 32px           |
| Display md  | 36px            | 44px        | 24px           |
| Display sm  | 30px            | 38px        | 20px           |
| Display xs  | 24px            | 32px        | 18px           |
| Text xl     | 20px            | 30px        | 16px           |
| Text lg     | 18px            | 28px        | 14px           |
| Text md     | 16px            | 24px        | 12px           |
| Text sm     | 14px            | 20px        | 10px           |
| Text xs     | 12px            | 18px        | 8px            |

Display sizes are for headings. Keep form fields at 16px on mobile, because iOS Safari zooms into a field with smaller text.

Don't add letter spacing to Arabic text. It breaks the joins between letters.

## Spacing, radius, and grid {#spacing}

| Item                    | Values                                                    |
| ----------------------- | --------------------------------------------------------- |
| Spacing scale           | 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128px |
| Radius                  | 2, 4, 8, 16, 24px, and full                               |
| Button and field radius | 4px                                                       |
| Page width              | 1280px, with 32px at each side (16px on mobile)           |

## Use the values in code {#code}

Install the stylesheet, then use the variables:

```css app.css
@import '@dev-dga/css';

.summary {
  padding: var(--ddga-space-6);
  border: 1px solid var(--ddga-color-border);
  border-radius: var(--ddga-radius-md);
  color: var(--ddga-text-primary);
  background: var(--ddga-color-card);
}
```

Use the role variables, such as `--ddga-text-primary`, for anything that must change in dark mode. The numbered steps, such as `--ddga-sa-600`, stay the same in both modes.

To try another brand color and copy the CSS, open the [theme studio](/theme). To read how one color fills the whole scale, read the [theming guide](/theming).

## Sources {#sources}

The values come from the DGA Figma files, read in November 2026, and the type sizes match the [DGA typography page](https://design.dga.gov.sa/guidelines/foundations/typography). dev-dga is independent and isn't endorsed by the DGA. Before a formal review, check your design against the current DGA files.
