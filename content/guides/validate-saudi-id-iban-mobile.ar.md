---
seoTitle: 'التحقق من رقم الهوية والآيبان والجوال السعودي في JavaScript'
description: 'أكواد TypeScript وRegex للتحقق من رقم الهوية الوطنية والإقامة، ورقم الآيبان السعودي مع خانتي التحقق، ورقم الجوال، مع نموذج React ومصدر كل قاعدة.'
lead: 'أربع دوال قصيرة للأرقام التي تطلبها أغلب النماذج السعودية. لكل قاعدة مصدرها، وتقبل كل دالة الأرقام العربية أيضاً.'
updated: '2027-01-02'
---

## القواعد {#rules}

| الرقم          | الشكل                                                   | المصدر                                                                                        |
| -------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| الهوية الوطنية | 10 أرقام، تبدأ بـ 1                                     | [دليل قواعد البنك المركزي](https://rulebook.sama.gov.sa/en/node/2420)                         |
| الإقامة        | 10 أرقام، تبدأ بـ 2                                     | [دليل قواعد البنك المركزي](https://rulebook.sama.gov.sa/en/node/2420)                         |
| الآيبان        | 24 خانة: `SA`، ثم رقمان للتحقق، ورمز البنك، ورقم الحساب | [خدمة التحقق من الآيبان](https://www.sama.gov.sa/en-US/Services/pages/ibanchecker.aspx)       |
| الجوال         | `+966`، ثم 5 وبعدها 8 أرقام                             | [وثيقة الاتحاد الدولي للاتصالات](https://www.itu.int/itudoc/itu-t/number/s/sau/85619_ww9.doc) |

يكشف هذا الفحص أخطاء الكتابة. ولا يثبت أن الرقم موجود أو أنه للمستخدم.

## تنظيف النص أولاً {#clean}

يكتب بعض الناس الأرقام العربية، أو يلصقون الرقم بمسافات. نظف النص قبل كل فحص:

```ts saudi-data.ts
/** Changes ٠-٩ and ۰-۹ to 0-9, and removes spaces, dashes, and direction marks. */
export function clean(value: string) {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[\s\-\u200E\u200F]/g, '')
    .toUpperCase();
}
```

## رقم الهوية والإقامة {#id}

```ts saudi-data.ts
export function isSaudiId(value: string) {
  return /^[12]\d{9}$/.test(clean(value));
}

/** Common Luhn check. It is not an official rule. */
export function passesLuhn(value: string) {
  const sum = [...clean(value)].reduce((total, digit, i) => {
    const n = i % 2 === 0 ? Number(digit) * 2 : Number(digit);
    return total + (n > 9 ? n - 9 : n);
  }, 0);
  return sum % 10 === 0;
}

isSaudiId('1000000008'); // true
passesLuhn('1000000008'); // true
passesLuhn('1000000009'); // false
```

الخانة الأخيرة للتحقق. يذكر البنك المركزي أن معادلتها عند مركز المعلومات الوطني، ولا ينشرها في صفحته. والشائع في الأكواد المنشورة معادلة Luhn. إذا فشل `passesLuhn`، اعرض تنبيهاً ولا تمنع المستخدم.

توجد أرقام أولى أخرى للزوار والحجاج والجهات. اقبلها فقط إذا كانت خدمتك تحتاجها.

## رقم الآيبان {#iban}

انقل أول أربع خانات إلى النهاية، وحوّل الحروف إلى أرقام، ثم اقسم على 97. يجب أن يكون الباقي 1:

```ts saudi-data.ts
export function isSaudiIban(value: string) {
  const iban = clean(value);
  if (!/^SA\d{4}[A-Z0-9]{18}$/.test(iban)) return false;

  const digits = (iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, (letter) =>
    String(letter.charCodeAt(0) - 55),
  );
  return [...digits].reduce((rest, digit) => (rest * 10 + Number(digit)) % 97, 0) === 1;
}

isSaudiIban('SA03 8000 0000 6080 1016 7519'); // true
isSaudiIban('SA04 8000 0000 6080 1016 7519'); // false
```

الرقم في المثال للتجربة. اطلب من المستخدم رقم الآيبان من بنكه، ولا تحسبه له.

## رقم الجوال {#mobile}

اقبل الصيغ التي يكتبها الناس، واحفظ صيغة واحدة:

```ts saudi-data.ts
/** Returns +9665XXXXXXXX, or null when it is not a Saudi mobile number. */
export function toSaudiMobile(value: string) {
  const match = /^(?:\+966|00966|966|0)?(5\d{8})$/.exec(clean(value));
  return match ? `+966${match[1]}` : null;
}

toSaudiMobile('050 000 0000'); // '+966500000000'
toSaudiMobile('٠٥٠٠٠٠٠٠٠٠'); // '+966500000000'
toSaudiMobile('0110000000'); // null
```

## استخدامها في نموذج React {#form}

```tsx payout-form.tsx
import { useState, type FormEvent } from 'react';
import { Button, TextInput } from '@dev-dga/react';
import { isSaudiIban, isSaudiId, toSaudiMobile } from './saudi-data';

type Field = 'id' | 'iban' | 'mobile';

export function PayoutForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (field: Field) => String(data.get(field) ?? '');

    const next: typeof errors = {};
    if (!isSaudiId(text('id'))) next.id = 'أدخل 10 أرقام تبدأ بـ 1 أو 2.';
    if (!isSaudiIban(text('iban'))) next.iban = 'تحقق من رقم الآيبان. يبدأ بـ SA وطوله 24 خانة.';
    if (!toSaudiMobile(text('mobile'))) next.mobile = 'أدخل رقم جوال سعودي، مثل 0500000000.';
    setErrors(next);
  }

  return (
    <form noValidate onSubmit={submit} style={{ display: 'grid', gap: 16 }}>
      <TextInput
        name="id"
        label="رقم الهوية أو الإقامة"
        dir="ltr"
        inputMode="numeric"
        error={!!errors.id}
        errorMessage={errors.id}
      />
      <TextInput
        name="iban"
        label="رقم الآيبان"
        dir="ltr"
        error={!!errors.iban}
        errorMessage={errors.iban}
      />
      <TextInput
        name="mobile"
        type="tel"
        label="رقم الجوال"
        dir="ltr"
        autoComplete="tel"
        error={!!errors.mobile}
        errorMessage={errors.mobile}
      />
      <Button type="submit">متابعة</Button>
    </form>
  );
}
```

تحافظ `dir="ltr"` على ترتيب الأرقام في الصفحة العربية. لتثبيت المكتبة، اقرأ [صفحة التثبيت](/ar/installation). ولأخطاء الخادم، اقرأ [دليل النماذج](/ar/forms).

## قبل الإطلاق {#ship}

1. افحص القيم مرة أخرى على الخادم. يستطيع المستخدم تجاوز الكود في المتصفح.
2. لا تضع هذه الأرقام في الروابط أو السجلات. هذه بيانات شخصية.
3. للتأكد من هوية المستخدم، استخدم خدمة مثل نفاذ. فحص الشكل لا يكفي لذلك.
