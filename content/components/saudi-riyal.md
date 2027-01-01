---
title: Saudi Riyal
slug: saudi-riyal
category: Data display
status: new
description: 'React SaudiRiyal component that renders the official Riyal symbol with SDGA-compliant amount formatting: fixed symbol position, RTL-safe sign, numerals, and tones.'
seoTitle: 'SaudiRiyal: official Riyal symbol with correct formatting'
updated: '2027-01-02'
---

SaudiRiyal pins the official Riyal glyph before the number in both directions, keeps the digits left to right, and announces the currency to screen readers. Pass a `number` to format it.

## When to use

Use SaudiRiyal for every monetary amount in a Saudi service: fees, fines, balances, and totals. Pass a number and let the component place the symbol, format the digits, and handle negatives.

Use the symbol alone in column headers or labels.

## Example: Amount

```tsx
import { SaudiRiyal } from '@dev-dga/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'baseline' }}>
      <SaudiRiyal value={1234.5} decimals={2} size="3xl" />
      <SaudiRiyal value={49} size="xl" tone="muted" />
    </div>
  );
}
```

## Example: Sizes

```tsx
import { SaudiRiyal } from '@dev-dga/react';

const SIZES = ['2xs', 'xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl'] as const;

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      {SIZES.map((size) => (
        <SaudiRiyal key={size} value={1234.56} decimals={2} size={size} />
      ))}
    </div>
  );
}
```

## Example: Tones

```tsx
import { SaudiRiyal } from '@dev-dga/react';

const TONES = ['default', 'muted', 'brand', 'success', 'error'] as const;

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
      {TONES.map((tone) => (
        <SaudiRiyal key={tone} value={1234.56} decimals={2} size="xl" tone={tone} />
      ))}
      <span style={{ background: '#14573A', padding: '6px 12px', borderRadius: 8 }}>
        <SaudiRiyal value={1234.56} decimals={2} size="xl" tone="inverted" />
      </span>
    </div>
  );
}
```

## Example: Negative and written values

```tsx
import { SaudiRiyal } from '@dev-dga/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <SaudiRiyal value={1500} decimals={2} size="xl" />
      <SaudiRiyal value={-320.5} decimals={2} size="xl" tone="error" />
      <SaudiRiyal value="1.2 million" size="xl" />
    </div>
  );
}
```

## Example: Numerals

```tsx
import { SaudiRiyal } from '@dev-dga/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <SaudiRiyal value={1234.56} decimals={2} size="xl" numerals="latn" />
      <SaudiRiyal value={1234.56} decimals={2} size="xl" numerals="arab" />
    </div>
  );
}
```

## Example: The symbol

```tsx
import { SaudiRiyalSymbol } from '@dev-dga/react';

const SIZES = ['sm', 'lg', '2xl', '3xl'] as const;
const COIN_TONES = ['default', 'brand', 'success', 'error'] as const;

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        {SIZES.map((size) => (
          <SaudiRiyalSymbol key={size} size={size} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        {COIN_TONES.map((tone) => (
          <SaudiRiyalSymbol key={tone} size="2xl" appearance="coin" tone={tone} />
        ))}
      </div>
    </div>
  );
}
```

## Example: Inline in text

```tsx
import { SaudiRiyal } from '@dev-dga/react';

export default function Demo() {
  return (
    <p style={{ maxWidth: 460, fontSize: 16, lineHeight: 1.7, margin: 0 }}>
      Renew your vehicle registration for just{' '}
      <SaudiRiyal value={49.99} decimals={2} tone="brand" />, down from{' '}
      <SaudiRiyal value={99} decimals={2} tone="muted" />.
    </p>
  );
}
```

## Example: As a link

```tsx
import { SaudiRiyal } from '@dev-dga/react';

export default function Demo() {
  return (
    <SaudiRiyal asChild value={49.99} decimals={2} size="2xl" tone="brand">
      <a href="#pricing" />
    </SaudiRiyal>
  );
}
```

## Accessibility

The amount is exposed as an image with an accessible name that reads the currency and value, and the symbol glyph is `aria-hidden`. Digits stay left to right in Arabic layouts, and negative amounts keep the sign on the correct side.

The component inherits font size so it scales with the surrounding text.

## Questions

### Why is the symbol on the left in an Arabic page?

The Saudi Central Bank guideline puts the symbol to the left of the number in every language. The component keeps it there in both directions.

### How do I show halalas?

Set `decimals={2}`. The component adds the separators and the two digits.

### How do I show only the symbol?

Use `SaudiRiyalSymbol`. Set `appearance="coin"` to put it in a circle.

### How do I write "1.2 million"?

Pass text instead of a number: `<SaudiRiyal value="1.2 million" />`. The symbol stays to the left of the whole value.

### Where do I get the SVG or the Unicode character?

Read the [Saudi riyal symbol guide](/guides/saudi-riyal-symbol). It shows the character to copy and links to the official files of the Saudi Central Bank.
