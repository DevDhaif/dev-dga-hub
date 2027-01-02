---
description: 'أضف العربية والاتجاه من اليمين إلى اليسار والوضع الداكن إلى تطبيق React أو Next.js بمزود واحد. يضبط DgaProvider الاتجاه واللغة والألوان لكل المكونات، ومنها النوافذ والقوائم.'
seoTitle: 'دعم العربية وRTL والوضع الداكن في React: DgaProvider'
---

استورد ملف التنسيقات مرة واحدة (`import '@dev-dga/css'`)، ثم غلف تطبيقك بـ `DgaProvider` واحد. يوفر المزود الاتجاه، الوضع الداكن، والسمة لكل المكونات، ومنها الطبقات المنبثقة.

## When to use

استخدم DgaProvider مرة واحدة في جذر تطبيقك بعد استيراد `@dev-dga/css`. اضبط `dir="rtl"` للعربية، و`mode="dark"` للوضع الداكن، و`theme` لاختيار ألوان العلامة. تقرأ كل المكونات هذه القيم من المزود، حتى الحوارات والقوائم المعروضة في البوابات.

يمكنك وضع مزود داخل آخر لعرض معاينة تختلف عن الصفحة، مثل الأمثلة في هذا الموقع.

## Example: Language and dark mode switch

```tsx
import { useState } from 'react';
import { Button, DgaProvider } from '@dev-dga/react';

export default function Demo() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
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
        <Button>إجراء بالثيم</Button>
        <Button variant="secondary">ثانوي</Button>
        <Button variant="outline">محدد</Button>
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
        <span>كل ما بالداخل يرث الوضع الداكن.</span>
        <Button>تأكيد</Button>
        <Button variant="secondary">إلغاء</Button>
      </div>
    </DgaProvider>
  );
}
```

## Accessibility

يضبط المزود قيمة `dir`، لتتبع خوارزمية الاتجاه الثنائي في المتصفح والتقنيات المساعدة اتجاه القراءة. ويضبط `lang` على عنصره أيضاً. أضف `lang` إلى `<html>` بنفسك، ليقرأ قارئ الشاشة عنوان الصفحة باللغة الصحيحة.

تظهر الطبقات المنبثقة داخل بوابة المزود، مما يجعلها ترث منه الاتجاه، السمة، وإعدادات التباين بدل إعدادات المستند الافتراضية.

## Questions

### كيف أحول موقع React من اليمين إلى اليسار (RTL)؟

اضبط `dir="rtl"` و`locale="ar"` على `DgaProvider`، وأضف `lang="ar" dir="rtl"` إلى `<html>`. تنعكس المسافات والأسهم ومفاتيح التنقل في المكونات. التفاصيل في [صفحة العربية وRTL](/ar/rtl).

### كيف أستخدمه في Next.js؟

ضع `lang` و`dir` على `<html>` في `app/layout.tsx`، وغلف `children` بالمزود. الملفات كاملة في [دليل بناء صفحة حكومية](/ar/guides/build-a-government-page).

### كيف أضيف زر الوضع الداكن؟

احفظ الوضع في `state` ومرره إلى `mode`، كما في المثال الأول. واحفظ الاختيار في cookie إذا كان الخادم يعرض الصفحة بنفس الوضع.

### هل يتبع الوضع الداكن في جهاز المستخدم؟

لا يتبعه تلقائياً. اقرأ `window.matchMedia('(prefers-color-scheme: dark)').matches` داخل `useEffect`، ومرر النتيجة إلى `mode`.

### كيف أستخدم لون جهتي؟

مرر اللون: `theme={{ primary: '#7C3AED' }}`. تأتي درجات المرور والضغط منه.
