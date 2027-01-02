---
description: 'مؤشر خطوات (Stepper) في React للنماذج متعددة الخطوات. يعرض الخطوات المكتملة والحالية والقادمة، أفقياً أو عمودياً، ويعمل بالعربية من اليمين إلى اليسار.'
seoTitle: 'مؤشر خطوات Stepper في React للنماذج متعددة الخطوات'
---

يحدد كل `Step` حالته `state`: مكتملة، حالية، أو قادمة. اختر التخطيط بـ `orientation`، وشكل العلامة بـ `appearance`.

## When to use

استخدم ProgressIndicator للتدفقات ذات عدد خطوات ثابت، مثل طلب رخصة بخطواته: البيانات الشخصية، المستندات، المراجعة، والدفع. اعرضه في كل خطوة ليعرف المستخدم موضعه وما تبقى.

استخدم التخطيط العمودي حين يكون للخطوات أوصاف. لعرض نسبة مئوية، استخدم Progress.

## Example: Multi-step form

```tsx
import { useState } from 'react';
import {
  Button,
  ProgressIndicator,
  Step,
  StepContent,
  StepDescription,
  StepIndicator,
  StepTitle,
} from '@dev-dga/react';

const STEPS = ['بياناتك', 'المستندات', 'المراجعة'];

export default function Demo() {
  const [current, setCurrent] = useState(0);

  return (
    <div style={{ display: 'grid', gap: 24, inlineSize: 560, maxWidth: '100%' }}>
      <ProgressIndicator aria-label="خطوات الطلب">
        {STEPS.map((title, i) => (
          <Step
            key={title}
            state={i < current ? 'completed' : i === current ? 'current' : 'upcoming'}
          >
            <StepIndicator step={i + 1} />
            <StepContent>
              <StepTitle>{title}</StepTitle>
              {i < current && <StepDescription>مكتملة</StepDescription>}
              {i === current && <StepDescription>الحالية</StepDescription>}
            </StepContent>
          </Step>
        ))}
      </ProgressIndicator>
      <p aria-live="polite" style={{ margin: 0 }}>
        الخطوة {current + 1} من {STEPS.length}
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <Button
          variant="secondary"
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
        >
          السابق
        </Button>
        <Button disabled={current === STEPS.length - 1} onClick={() => setCurrent(current + 1)}>
          التالي
        </Button>
      </div>
    </div>
  );
}
```

## Example: Horizontal steps

```tsx
import {
  ProgressIndicator,
  Step,
  StepIndicator,
  StepContent,
  StepTitle,
  StepDescription,
} from '@dev-dga/react';

export default function Demo() {
  return (
    <ProgressIndicator aria-label="تقدم الطلب" style={{ inlineSize: 640, maxWidth: '100%' }}>
      <Step state="completed">
        <StepIndicator step={1} />
        <StepContent>
          <a href="#details">
            <StepTitle>بياناتك</StepTitle>
          </a>
          <StepDescription>مكتمل</StepDescription>
        </StepContent>
      </Step>
      <Step state="current">
        <StepIndicator step={2} />
        <StepContent>
          <a href="#documents">
            <StepTitle>رفع المستندات</StepTitle>
          </a>
          <StepDescription>قيد التنفيذ</StepDescription>
        </StepContent>
      </Step>
      <Step state="upcoming">
        <StepIndicator step={3} />
        <StepContent>
          <StepTitle>المراجعة</StepTitle>
        </StepContent>
      </Step>
      <Step state="upcoming">
        <StepIndicator step={4} />
        <StepContent>
          <StepTitle>إرسال</StepTitle>
        </StepContent>
      </Step>
    </ProgressIndicator>
  );
}
```

## Example: Vertical steps

```tsx
import {
  ProgressIndicator,
  Step,
  StepIndicator,
  StepContent,
  StepTitle,
  StepDescription,
} from '@dev-dga/react';

export default function Demo() {
  return (
    <ProgressIndicator
      orientation="vertical"
      aria-label="الإعداد"
      style={{ inlineSize: 320, maxWidth: '100%' }}
    >
      <Step state="completed">
        <StepIndicator step={1} />
        <StepContent>
          <a href="#account">
            <StepTitle>إنشاء حساب</StepTitle>
          </a>
          <StepDescription>تم قبل يومين</StepDescription>
        </StepContent>
      </Step>
      <Step state="completed">
        <StepIndicator step={2} />
        <StepContent>
          <a href="#verify">
            <StepTitle>تأكيد البريد الإلكتروني</StepTitle>
          </a>
        </StepContent>
      </Step>
      <Step state="current">
        <StepIndicator step={3} />
        <StepContent>
          <a href="#profile">
            <StepTitle>استكمال الملف الشخصي</StepTitle>
          </a>
          <StepDescription>موصى به</StepDescription>
        </StepContent>
      </Step>
      <Step state="upcoming">
        <StepIndicator step={4} />
        <StepContent>
          <StepTitle>دعوة أعضاء الفريق</StepTitle>
        </StepContent>
      </Step>
    </ProgressIndicator>
  );
}
```

## Example: Dot appearance

```tsx
import { ProgressIndicator, Step, StepIndicator, StepContent, StepTitle } from '@dev-dga/react';

export default function Demo() {
  return (
    <ProgressIndicator
      appearance="dot"
      aria-label="تقدم الرفع"
      style={{ inlineSize: 480, maxWidth: '100%' }}
    >
      <Step state="completed">
        <StepIndicator step={1} />
        <StepContent>
          <a href="#select">
            <StepTitle>الاختيار</StepTitle>
          </a>
        </StepContent>
      </Step>
      <Step state="current">
        <StepIndicator step={2} />
        <StepContent>
          <a href="#upload">
            <StepTitle>الرفع</StepTitle>
          </a>
        </StepContent>
      </Step>
      <Step state="upcoming">
        <StepIndicator step={3} />
        <StepContent>
          <StepTitle>المراجعة</StepTitle>
        </StepContent>
      </Step>
    </ProgressIndicator>
  );
}
```

## Accessibility

يعرض ProgressIndicator الخطوات في قائمة مرتبة، وتحمل الخطوة الحالية `aria-current="step"`. الرقم وعلامة الصح مخفيان عن قارئ الشاشة، لذلك اكتب حالة الخطوة المكتملة في `StepDescription`.

أبق عناوين الخطوات قصيرة وفريدة، ليسهل تمييزها عند قراءة القائمة.

## Questions

### كيف أبني نموذجاً متعدد الخطوات في React؟

احفظ رقم الخطوة في `state`، واعرض حقول هذه الخطوة فقط، وحدد `state` لكل `Step` من الرقم. المثال الأول يطبق هذه الطريقة.

### كيف يرجع المستخدم إلى خطوة مكتملة؟

ضع `StepTitle` داخل رابط لتلك الخطوة. واترك الخطوات القادمة بدون روابط.

### كيف أعرض الخطوات في الجوال؟

استخدم `orientation="vertical"` إذا كانت العناوين طويلة. ومع ثلاثة أو أربعة عناوين قصيرة، يأخذ `appearance="dot"` مساحة أقل.

### ما الفرق بينه وبين شريط التقدم Progress؟

يعرض ProgressIndicator خطوات لها أسماء. ويعرض [Progress](/ar/components/progress) نسبة مئوية، مثل رفع ملف.
