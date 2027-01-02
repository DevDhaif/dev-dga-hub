---
seoTitle: 'التاريخ الهجري في JavaScript وReact: التحويل من هجري إلى ميلادي'
description: 'اعرض التاريخ الهجري في JavaScript بدون مكتبة، وحوّل التاريخ من هجري إلى ميلادي والعكس بتقويم أم القرى، وأضف منتقي تاريخ هجري إلى نموذج React.'
lead: 'اعرض التاريخ الهجري بدالة جاهزة في المتصفح، وحوّله إلى ميلادي والعكس، ودع المستخدم يختاره في النموذج. كل الأكواد بتقويم أم القرى المستخدم في السعودية.'
updated: '2027-01-02'
---

## تحويل التاريخ {#tool}

اختر يوماً. وبدّل بين الهجري والميلادي من داخل التقويم.

[[hijri-tool]]

## عرض التاريخ الهجري في JavaScript {#format}

الدالة `Intl.DateTimeFormat` موجودة في المتصفح وNode.js، فلا تحتاج إلى مكتبة:

```ts hijri.ts
export function formatHijri(date: Date, language: 'ar' | 'en' = 'ar') {
  return new Intl.DateTimeFormat(`${language}-SA-u-ca-islamic-umalqura-nu-latn`, {
    dateStyle: 'long',
    timeZone: 'Asia/Riyadh',
  }).format(date);
}

formatHijri(new Date('2027-01-02T09:00:00Z')); // 24 رجب 1448 هـ
formatHijri(new Date('2027-01-02T09:00:00Z'), 'en'); // Rajab 24, 1448 AH
```

حدد التقويم بنفسك. مع `ar-SA` وحدها تختلف النتيجة حسب المتصفح أو الخادم: يعطيك Node.js 24 تاريخاً ميلادياً.

وحدد `timeZone` أيضاً. بدونها قد يعرض خادم في منطقة زمنية أخرى اليوم السابق أو التالي.

## التحويل من هجري إلى ميلادي {#convert}

تعرض `Intl` التاريخ فقط. للتحويل في الاتجاهين، ثبّت حزمة التاريخ من React Aria:

```bash terminal
npm install @internationalized/date
```

```ts convert.ts
import {
  CalendarDate,
  GregorianCalendar,
  IslamicUmalquraCalendar,
  parseDate,
  toCalendar,
} from '@internationalized/date';

const ummAlQura = new IslamicUmalquraCalendar();

export function toHijri(gregorian: string) {
  const { year, month, day } = toCalendar(parseDate(gregorian), ummAlQura);
  return { year, month, day };
}

export function toGregorian(year: number, month: number, day: number) {
  const date = new CalendarDate(ummAlQura, year, month, day);
  if (date.year !== year || date.month !== month || date.day !== day) {
    throw new RangeError('This Hijri date does not exist.');
  }
  return toCalendar(date, new GregorianCalendar()).toString();
}

toHijri('2027-01-02'); // { year: 1448, month: 7, day: 24 }
toGregorian(1448, 9, 1); // '2027-02-08'
```

الشهر الهجري 29 أو 30 يوماً. إذا كان اليوم غير موجود، تغيره الحزمة إلى آخر يوم في الشهر. لذلك تتحقق `toGregorian` من اليوم وتعطي خطأ.

قارنت الحزمة مع `Intl` في Node.js على 35,307 تواريخ من 1883 إلى 2172، وتطابقت كلها. ويغطي جدول أم القرى فيها السنوات من 1300 إلى 1599.

## إضافة منتقي تاريخ هجري في React {#picker}

في `DatePicker` من dev-dga التقويمان معاً:

```tsx birth-date.tsx
import { DatePicker } from '@dev-dga/react';

export function BirthDate() {
  return (
    <DatePicker
      name="birthDate"
      label="تاريخ الميلاد"
      defaultCalendar="hijri"
      showSecondaryCalendar
      maxValue={new Date()}
    />
  );
}
```

تعرض `showSecondaryCalendar` يوم التقويم الآخر تحت كل يوم. ويرسل النموذج `birthDate` نصاً ميلادياً بصيغة `YYYY-MM-DD`، حتى إذا اختار المستخدم يوماً هجرياً. لتثبيت المكتبة، اقرأ [صفحة التثبيت](/ar/installation). ولكل الخصائص، اقرأ [صفحة منتقي التاريخ](/ar/components/date-picker).

## حفظ تاريخ واحد {#store}

احفظ التاريخ الميلادي، واعرض النص الهجري عند الحاجة. بهذه الطريقة يعمل الترتيب وحساب العمر والبحث في قاعدة البيانات كالمعتاد.

لقراءة تاريخ محفوظ، استخدم `parseDateOnly('2027-01-02')` من `@dev-dga/react`. أما `new Date('2027-01-02')` فتقرؤه بتوقيت UTC، فيرى المستخدم غرب UTC يوم 1 يناير.

## أسئلة شائعة {#questions}

### لماذا يختلف التاريخ الهجري بيوم واحد؟

لسببين في الغالب: المنطقة الزمنية غير محددة، أو الكود يستخدم تقويماً إسلامياً آخر مثل `islamic-civil`. استخدم `islamic-umalqura`.

### هل يعطي البداية الرسمية لشهر رمضان؟

يعطي التاريخ في تقويم أم القرى. والبداية الرسمية تتبع إعلان رؤية الهلال، فقد تختلف بيوم.

### كيف أحسب العمر من تاريخ ميلاد هجري؟

حوّل تاريخ الميلاد إلى ميلادي، ثم احسب العمر. السنة الهجرية أقصر بنحو 11 يوماً، لذلك يكون العمر بالسنوات الهجرية أكبر.
