---
seoTitle: 'بناء موقع حكومي بكود المنصات: Next.js وVite وLaravel خطوة بخطوة'
description: 'خطوات تطبيق كود المنصات في React: التثبيت، واتجاه الصفحة، ونموذج طلب رخصة بالعربية، وأخطاء الخادم. مجربة في Next.js وVite وLaravel.'
lead: 'هذا الدليل يبني نموذج طلب رخصة بالعربية حسب كود المنصات، في Next.js وVite وLaravel مع Inertia. شغّلت كل نسخة قبل كتابة الخطوات.'
updated: '2027-01-02'
---

## ماذا ستبني {#overview}

الصفحة نموذج فيه رقم الهوية والمدينة وتاريخ البدء. يختار المستخدم التاريخ من التقويم الهجري أو الميلادي. يستخدم النموذج `@dev-dga/react`، وهي مكتبة React مستقلة تطبق كود المنصات. هيئة الحكومة الرقمية لم تصدرها ولم تعتمدها.

| الإطار                    | الإصدار المجرب                      |
| ------------------------- | ----------------------------------- |
| Next.js مع App Router     | 16.5.3                              |
| Vite                      | 8.4.6                               |
| Laravel مع Inertia وReact | ‏12.78 مع `@inertiajs/react` 2.3.29 |

تحتاج React 19 في الأطر الثلاثة.

## تثبيت الحزم {#install}

شغّل هذا الأمر في مشروعك:

```bash terminal
npm install @dev-dga/react @dev-dga/css @dev-dga/tokens @fontsource/ibm-plex-sans-arabic
```

المكونات تأتي بدون أنماط، ولهذا تحتاج `@dev-dga/css`. وخط IBM Plex Sans Arabic هو خط كود المنصات.

## كتابة النموذج {#form}

هذا المكون يعمل كما هو في Next.js وVite. لكل حقل تسمية، وكل `name` يصبح مفتاحاً في `FormData`.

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

يرسل حقل التاريخ نصاً ميلادياً بصيغة `YYYY-MM-DD`، حتى لو كان التقويم المعروض هجرياً.

## Next.js {#nextjs}

حمّل الخطوط والأنماط مرة واحدة في ملف `layout.tsx` الرئيسي. ضع `dir="rtl"` على `<html>` حتى يظهر الاتجاه الصحيح قبل تحميل React.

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

يحمل `DgaProvider` الاتجاه واللغة والسمة. ويحتاج إلى المتصفح، فضعه في مكون عميل (client component).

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

ثم اعرض النموذج. تحتاج `@dev-dga/react` بالإصدار 1.10.2 أو أحدث. في الإصدارات الأقدم، ضع منتقي التاريخ داخل `<Suspense>`، لأن أمر `next build` يتوقف إذا كان `cacheComponents` مفعلاً.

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

اكتب `<html lang="ar" dir="rtl">` في `index.html`، ثم استورد الأنماط وضع التطبيق داخل المزود:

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

## Laravel مع Inertia {#laravel}

ابدأ من حزمة Laravel الجاهزة لـ React ‏(React starter kit). ضع `lang="ar" dir="rtl"` على `<html>` في `resources/views/app.blade.php`.

تستخدم الحزمة Tailwind 4. اكتب ترتيب الطبقات أولاً، حتى تبقى أصناف Tailwind قادرة على تعديل المكون:

```css resources/css/app.css
@layer theme, base, ddga-base, ddga-components, components, utilities;
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/preflight.css' layer(base);
@import 'tailwindcss/utilities.css' layer(utilities);
@import '@dev-dga/css';
```

ضع التطبيق داخل المزود:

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

تحقق من البيانات في الخادم، واكتب الرسائل بالعربية:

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

يعطيك `<Form>` من Inertia الأخطاء. مرر كل خطأ إلى حقله، فيعرض المكون الرسالة ويربطها بالحقل لقارئ الشاشة.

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

## فحص الصفحة قبل الإطلاق {#check}

1. تنقل في النموذج بلوحة المفاتيح فقط. يجب أن تظهر حلقة التركيز دائماً.
2. افتح الصفحة بعرض 375 بكسل. يجب ألا تتحرك أفقياً.
3. فعّل الوضع الداكن بـ `<DgaProvider mode="dark">` واقرأ كل تسمية.
4. قارن الشاشة بقالب Figma للصفحة نفسها من هيئة الحكومة الرقمية.

للصفحات الكاملة، ابدأ من [قوالب الصفحات](https://dev-dga-templates.vercel.app/ar). ولأنماط النماذج، اقرأ [دليل النماذج](/ar/forms). ولمعرفة ما تراجعه الهيئة، اقرأ [هل كود المنصات إلزامي](/ar/guides/is-platforms-code-mandatory).

## أسئلة شائعة {#questions}

### هل أستطيع استخدامها بدون Tailwind؟

نعم. استورد `@dev-dga/css` واكتب أنماط التخطيط بنفسك. Tailwind اختياري بإصداريه 3 و4.

### هل تعمل مع React 18؟

لا. تحتاج المكونات React 19.

### كيف أستخدم أداة برمجة بالذكاء الاصطناعي معها؟

أعط الأداة ملف [agents.md](https://dev-dga-hub.vercel.app/agents.md). فيه خطوات الإعداد والقواعد والأخطاء المتكررة.
