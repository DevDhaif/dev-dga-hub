---
title: DgaProvider
slug: dga-provider
category: Provider & utilities
status: stable
description: 'Add Arabic RTL and dark mode to a React or Next.js app with one provider. DgaProvider sets the direction, language, color mode, and brand color of every component, overlays included.'
seoTitle: 'React RTL and dark mode: DgaProvider'
updated: '2027-01-02'
---

Import the stylesheet once (`import '@dev-dga/css'`) and wrap your app in one `DgaProvider`. It supplies direction, dark mode, and theme to every component, including overlays.

## When to use

Use DgaProvider once at the root of your application, after importing `@dev-dga/css`. Set `dir="rtl"` for Arabic, `mode="dark"` for dark mode, and `theme` to pick the brand palette. Every component, including modals and menus rendered in portals, reads these values from the provider.

Nested providers are possible for a preview that differs from the page, such as the examples on this site.

## Example: Language and dark mode switch

```tsx
import { useState } from 'react';
import { Button, DgaProvider } from '@dev-dga/react';

export default function Demo() {
  const [lang, setLang] = useState<'ar' | 'en'>('en');
  const [dark, setDark] = useState(false);
  const ar = lang === 'ar';

  return (
    <DgaProvider
      dir={ar ? 'rtl' : 'ltr'}
      locale={lang}
      mode={dark ? 'dark' : 'light'}
      style={{
        padding: 24,
        borderRadius: 12,
        background: 'var(--ddga-color-background)',
        color: 'var(--ddga-color-foreground)',
      }}
    >
      <p style={{ marginBlock: '0 16px' }}>{ar ? 'خدمة إصدار الرخص' : 'License service'}</p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Button onClick={() => setLang(ar ? 'en' : 'ar')}>{ar ? 'English' : 'العربية'}</Button>
        <Button variant="secondary" aria-pressed={dark} onClick={() => setDark(!dark)}>
          {ar ? 'الوضع الداكن' : 'Dark mode'}
        </Button>
      </div>
    </DgaProvider>
  );
}
```

## Example: Brand theme

```tsx
import { DgaProvider, Button } from '@dev-dga/react';

export default function Demo() {
  return (
    <DgaProvider
      theme={{ primary: 'lavender' }}
      style={{ padding: 24, borderRadius: 12, background: 'var(--ddga-color-background)' }}
    >
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Button>Themed action</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
      </div>
    </DgaProvider>
  );
}
```

## Example: Dark mode

```tsx
import { DgaProvider, Button } from '@dev-dga/react';

export default function Demo() {
  return (
    <DgaProvider
      mode="dark"
      style={{
        padding: 24,
        borderRadius: 12,
        background: 'var(--ddga-color-background)',
        color: 'var(--ddga-color-foreground)',
      }}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <span>Everything inside inherits dark mode.</span>
        <Button>Confirm</Button>
        <Button variant="secondary">Cancel</Button>
      </div>
    </DgaProvider>
  );
}
```

## Example: RTL with Arabic

```tsx
import { DgaProvider, Button } from '@dev-dga/react';

export default function Demo() {
  return (
    <DgaProvider
      dir="rtl"
      locale="ar"
      style={{ padding: 24, borderRadius: 12, background: 'var(--ddga-color-background)' }}
    >
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Button>تأكيد الطلب</Button>
        <Button variant="secondary">إلغاء</Button>
      </div>
    </DgaProvider>
  );
}
```

## Accessibility

The provider sets the `dir` attribute so the browser's bidirectional algorithm and assistive technology follow the reading direction. The provider also sets `lang` on its own element. Set `lang` on `<html>` yourself, so that the page title is read in the right language.

Overlays render inside the provider's portal, so they inherit direction, theme, and contrast settings rather than falling back to the document defaults.

## Questions

### How do I add RTL support to a React app?

Set `dir="rtl"` and `locale="ar"` on `DgaProvider`, and set `lang="ar" dir="rtl"` on `<html>`. The components flip their spacing, arrows, and keyboard keys. The [RTL page](/rtl) shows the details.

### How do I use it in Next.js?

Put `lang` and `dir` on `<html>` in `app/layout.tsx`, and wrap `children` in the provider. The [government page guide](/guides/build-a-government-page) has the full files.

### How do I add a dark mode toggle?

Keep the mode in state and pass it to `mode`, as in the first example. Save the choice in a cookie if the server must render the same mode.

### Does it follow the dark mode of the device?

Not by itself. Read `window.matchMedia('(prefers-color-scheme: dark)').matches` in an effect, and pass the result to `mode`.

### How do I use the color of my entity?

Pass a color: `theme={{ primary: '#7C3AED' }}`. The hover and pressed shades come from it.
