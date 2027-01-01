---
seoTitle: 'Build a Saudi government page with Platforms Code: Next.js, Vite, Laravel'
description: 'Step-by-step setup of DGA Platforms Code in React: install, right-to-left layout, an Arabic permit form, and server errors, tested in Next.js, Vite, and Laravel.'
lead: 'This guide builds one Arabic permit form that follows Platforms Code, in Next.js, Vite, and Laravel with Inertia. I ran each version before I wrote the steps.'
updated: '2027-01-02'
---

## What you build {#overview}

The page is a form with a national ID, a city, and a start date that the user can pick in the Hijri or Gregorian calendar. It uses `@dev-dga/react`, an independent React implementation of Platforms Code. The Digital Government Authority (DGA) didn't publish or endorse it.

| Framework                      | Tested version                       |
| ------------------------------ | ------------------------------------ |
| Next.js, App Router            | 16.5.3                               |
| Vite                           | 8.4.6                                |
| Laravel with Inertia and React | 12.78 with `@inertiajs/react` 2.3.29 |

You need React 19 in all three.

## Install the packages {#install}

Run this command in your project:

```bash terminal
npm install @dev-dga/react @dev-dga/css @dev-dga/tokens @fontsource/ibm-plex-sans-arabic
```

The components ship without styles, so `@dev-dga/css` is required. IBM Plex Sans Arabic is the font that Platforms Code uses.

## Write the form {#form}

This component works as is in Next.js and Vite. Every field has a label, and each `name` becomes a key in `FormData`.

```tsx permit-form.tsx
'use client';

import { useState, type FormEvent } from 'react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DatePicker,
  InlineAlert,
  Select,
  SelectItem,
  TextInput,
} from '@dev-dga/react';

export function PermitForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    console.log(Object.fromEntries(data));
    setSent(true);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>طلب رخصة بناء</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} style={{ display: 'grid', gap: 16 }}>
          <TextInput
            name="nationalId"
            label="رقم الهوية"
            inputMode="numeric"
            maxLength={10}
            required
          />
          <Select name="city" label="المدينة" placeholder="اختر المدينة" required>
            <SelectItem value="riyadh">الرياض</SelectItem>
            <SelectItem value="jeddah">جدة</SelectItem>
          </Select>
          <DatePicker name="startDate" label="تاريخ البدء" />
          <Button type="submit">إرسال الطلب</Button>
          {sent && <InlineAlert type="success" title="تم استلام طلبك" live="polite" />}
        </form>
      </CardContent>
    </Card>
  );
}
```

The date field submits a Gregorian `YYYY-MM-DD` string, even when the calendar shows Hijri dates.

## Next.js {#nextjs}

Load the fonts and the styles once, in the root layout. Set `dir="rtl"` on `<html>` so that the page mirrors before React loads.

```tsx app/layout.tsx
import type { ReactNode } from 'react';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@dev-dga/css';
import { Providers } from './providers';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

`DgaProvider` holds the direction, the locale, and the theme. It needs the browser, so put it in a client component.

```tsx app/providers.tsx
'use client';

import type { ReactNode } from 'react';
import { DgaProvider } from '@dev-dga/react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <DgaProvider dir="rtl" locale="ar">
      {children}
    </DgaProvider>
  );
}
```

Then render the form. This needs `@dev-dga/react` 1.10.2 or later. In an earlier version, wrap the date picker in `<Suspense>`, because `next build` stops when `cacheComponents` is on.

```tsx app/page.tsx
import { PermitForm } from './permit-form';

export default function Page() {
  return (
    <main style={{ maxWidth: 560, margin: '48px auto', padding: 16 }}>
      <PermitForm />
    </main>
  );
}
```

## Vite {#vite}

Set `<html lang="ar" dir="rtl">` in `index.html`. Then import the styles and wrap the app:

```tsx src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@dev-dga/css';
import { DgaProvider } from '@dev-dga/react';
import { PermitForm } from './permit-form';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DgaProvider dir="rtl" locale="ar">
      <PermitForm />
    </DgaProvider>
  </StrictMode>,
);
```

## Laravel with Inertia {#laravel}

Start from the Laravel React starter kit. Set `lang="ar" dir="rtl"` on `<html>` in `resources/views/app.blade.php`.

The starter kit uses Tailwind 4. Declare the layer order first, so that a Tailwind class can still adjust a component:

```css resources/css/app.css
@layer theme, base, ddga-base, ddga-components, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import 'tailwindcss/utilities.css' layer(utilities);
@import '@dev-dga/css';
```

Wrap the app in the provider:

```tsx resources/js/app.tsx
import '../css/app.css';
import { DgaProvider } from '@dev-dga/react';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

createInertiaApp({
  resolve: (name) =>
    resolvePageComponent(`./pages/${name}.tsx`, import.meta.glob('./pages/**/*.tsx')),
  setup({ el, App, props }) {
    createRoot(el).render(
      <DgaProvider dir="rtl" locale="ar">
        <App {...props} />
      </DgaProvider>,
    );
  },
});
```

Validate on the server, with messages in Arabic:

```php routes/web.php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('permits/create', fn () => Inertia::render('permits/create'));

Route::post('permits', function (Request $request) {
    $request->validate([
        'nationalId' => ['required', 'digits:10'],
        'city' => ['required', 'in:riyadh,jeddah'],
        'startDate' => ['nullable', 'date'],
    ], [
        'nationalId.*' => 'أدخل رقم هوية من 10 أرقام.',
        'city.*' => 'اختر المدينة.',
    ]);

    return back();
});
```

Inertia's `<Form>` gives you the errors. Pass each one to its field, and the component shows the message and links it to the input for screen readers.

```tsx resources/js/pages/permits/create.tsx
import { Button, DatePicker, InlineAlert, Select, SelectItem, TextInput } from '@dev-dga/react';
import { Form } from '@inertiajs/react';

export default function CreatePermit() {
  return (
    <Form action="/permits" method="post" style={{ display: 'grid', gap: 16 }}>
      {({ errors, processing, wasSuccessful }) => (
        <>
          <TextInput
            name="nationalId"
            label="رقم الهوية"
            inputMode="numeric"
            error={Boolean(errors.nationalId)}
            errorMessage={errors.nationalId}
          />
          <Select
            name="city"
            label="المدينة"
            placeholder="اختر المدينة"
            error={Boolean(errors.city)}
            errorMessage={errors.city}
          >
            <SelectItem value="riyadh">الرياض</SelectItem>
            <SelectItem value="jeddah">جدة</SelectItem>
          </Select>
          <DatePicker name="startDate" label="تاريخ البدء" />
          <Button type="submit" loading={processing}>
            إرسال الطلب
          </Button>
          {wasSuccessful && <InlineAlert type="success" title="تم استلام طلبك" live="polite" />}
        </>
      )}
    </Form>
  );
}
```

## Check the page before you ship {#check}

1. Move through the form with the keyboard only. The focus ring must always be visible.
2. Open the page at 375px wide. Nothing should scroll sideways.
3. Turn on dark mode with `<DgaProvider mode="dark">` and read every label.
4. Compare the screen with the DGA Figma template for the same page.

For full pages, start from the [page templates](https://dev-dga-templates.vercel.app/en). For more form patterns, read the [forms guide](/forms). To know what the DGA checks, read [is Platforms Code mandatory](/guides/is-platforms-code-mandatory).

## Common questions {#questions}

### Can I use it without Tailwind?

Yes. Import `@dev-dga/css` and write your own layout styles. Tailwind 3 and 4 are both optional.

### Does it work with React 18?

No. The components need React 19.

### How do I use an AI coding tool with it?

Give the tool [agents.md](https://dev-dga-hub.vercel.app/agents.md). It lists the setup, the rules, and the common mistakes.
