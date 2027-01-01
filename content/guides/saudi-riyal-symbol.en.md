---
seoTitle: 'Saudi riyal symbol: copy, official SVG, Unicode U+20C1, CSS, and React'
description: 'Copy the Saudi riyal symbol, find the official SVG and its Unicode code point U+20C1, and place it correctly in HTML, CSS, and React by the central bank rules.'
lead: 'Copy the Saudi riyal symbol as a character, or get the official SVG from the Saudi Central Bank. Then place it to the left of the number, in Arabic and in English.'
updated: '2027-01-02'
---

## Copy the symbol {#copy}

[[riyal-tool]]

The character needs a font that includes it. A device without one shows an empty box, so use the SVG on a public website. This page doesn't host the files: the Saudi Central Bank publishes the originals in [SVG, PNG, and EPS](https://www.sama.gov.sa/en-US/Currency/SRS/Pages/Guideline.aspx).

## Unicode {#unicode}

| Item       | Value                        |
| ---------- | ---------------------------- |
| Code point | U+20C1                       |
| Name       | SAUDI RIYAL SIGN             |
| Added in   | Unicode 17.0, September 2025 |
| HTML       | `&#x20C1;`                   |
| CSS        | `content: '\20C1'`           |
| JavaScript | `'\u20C1'`                   |

Don't use U+FDFC (﷼). It's an older sign for several rial currencies, and it isn't the Saudi symbol.

## Where the symbol goes {#rules}

The Saudi Central Bank guideline has ten rules. These decide the layout:

1. The symbol is to the left of the number, in every language.
2. There is a space between the symbol and the number.
3. With a written value, such as "123 million", the symbol is to the left of the whole value.
4. With a negative value, the symbol is to the left of the number and its minus sign.
5. The symbol is as tall as the text.
6. The shape is never stretched, flipped, or redrawn.
7. Inside a shape, leave clear space of one third of the symbol's height.
8. The color contrasts with the background.

In an Arabic page, the first rule needs care: the browser places inline content from right to left, so the symbol moves to the wrong side. Put the amount in an element with `dir="ltr"`.

## CSS {#css}

Download the SVG from the [Saudi Central Bank](https://www.sama.gov.sa/en-US/Currency/SRS/Pages/Guideline.aspx) and save it in your public folder. Then draw it as a mask so that it takes the text color:

```css riyal.css
.riyal::before {
  content: '';
  display: inline-block;
  inline-size: 0.9em;
  block-size: 1em;
  margin-inline-end: 0.25em;
  background: currentColor;
  mask: url('/saudi-riyal-symbol.svg') center / contain no-repeat;
}
```

```html page.html
<span class="riyal" dir="ltr" role="img" aria-label="1,250 Saudi riyals">1,250</span>
```

## React {#react}

The `SaudiRiyal` component formats the number, keeps the symbol on the left, and reads the currency to screen readers:

```tsx fee.tsx
import { SaudiRiyal, SaudiRiyalSymbol } from '@dev-dga/react';

export function Fee() {
  return (
    <p>
      Fee: <SaudiRiyal value={1250} decimals={2} />
    </p>
  );
}

export function Icon() {
  return <SaudiRiyalSymbol size="2xl" />;
}
```

See sizes, colors, and negative values on the [SaudiRiyal page](/components/saudi-riyal).

## Common questions {#questions}

### Does the symbol replace SAR?

`SAR` is still the ISO 4217 code. Use it in APIs, files, and bank messages, and show the symbol to people.

### Can I change its color?

Yes, when it contrasts with the background. Keep the shape as it is.

### Am I allowed to use it?

The central bank describes the symbol as suitable for all financial and commercial transactions that refer to the riyal. Its guideline names apps, online stores, invoices, and price tags. The artwork belongs to the central bank, so get the files from its website and don't present them as your own. This is a summary, not legal advice.

### Is this the official website?

No. The symbol belongs to the Saudi Central Bank, which publishes the [official guideline](https://www.sama.gov.sa/en-US/Currency/SRS/Pages/Guideline.aspx). dev-dga is an independent project.
