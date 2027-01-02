---
description: 'مكون Select في React لاختيار قيمة واحدة من قائمة، مع عنوان، وقيمة افتراضية، ورسالة خطأ. يعمل داخل النماذج، وبالعربية من اليمين إلى اليسار، وفي الوضع الداكن.'
seoTitle: 'قائمة اختيار في React: مكون Select بالعربية وRTL'
---

استخدم `Select` مع عناصر `SelectItem`، ولكل عنصر `value` ثابتة. ترث القائمة الوضع الداكن وRTL من المزود.

## When to use

استخدم Select حين يختار المستخدم خياراً واحداً من قائمة معروفة فيها 5 إلى 15 عنصر تقريباً، مثل المنطقة أو نوع الوثيقة. للقوائم الطويلة التي تحتاج بحثاً، أو للاختيار المتعدد، استخدم Dropdown. مع 4 خيارات أو أقل، يكون RadioGroup أسرع في القراءة.

مرر `placeholder` يصف الاختيار، واكتب التعليمات خارجه.

## Example: Country picker

```tsx
import { Select, SelectItem } from '@dev-dga/react';

export default function Demo() {
  return (
    <Select label="الدولة" placeholder="اختر دولة">
      <SelectItem value="sa">المملكة العربية السعودية</SelectItem>
      <SelectItem value="ae">الإمارات العربية المتحدة</SelectItem>
      <SelectItem value="bh">البحرين</SelectItem>
      <SelectItem value="kw">الكويت</SelectItem>
      <SelectItem value="qa">قطر</SelectItem>
      <SelectItem value="om">عمان</SelectItem>
    </Select>
  );
}
```

## Example: The 13 regions of Saudi Arabia

```tsx
import { Select, SelectItem } from '@dev-dga/react';

const REGIONS = [
  { value: 'riyadh', label: 'الرياض' },
  { value: 'makkah', label: 'مكة المكرمة' },
  { value: 'madinah', label: 'المدينة المنورة' },
  { value: 'qassim', label: 'القصيم' },
  { value: 'eastern', label: 'المنطقة الشرقية' },
  { value: 'asir', label: 'عسير' },
  { value: 'tabuk', label: 'تبوك' },
  { value: 'hail', label: 'حائل' },
  { value: 'northern-borders', label: 'الحدود الشمالية' },
  { value: 'jazan', label: 'جازان' },
  { value: 'najran', label: 'نجران' },
  { value: 'bahah', label: 'الباحة' },
  { value: 'jouf', label: 'الجوف' },
];

export default function Demo() {
  return (
    <Select name="region" label="المنطقة" placeholder="اختر المنطقة">
      {REGIONS.map((region) => (
        <SelectItem key={region.value} value={region.value}>
          {region.label}
        </SelectItem>
      ))}
    </Select>
  );
}
```

## Example: Default value, helper & a disabled option

```tsx
import { Select, SelectItem } from '@dev-dga/react';

export default function Demo() {
  return (
    <Select
      label="المنطقة"
      placeholder="اختر منطقة"
      defaultValue="riyadh"
      helperText="يستخدم لتوجيه طلبك."
    >
      <SelectItem value="riyadh">الرياض</SelectItem>
      <SelectItem value="makkah">مكة المكرمة</SelectItem>
      <SelectItem value="eastern" disabled>
        المنطقة الشرقية (غير متاحة)
      </SelectItem>
    </Select>
  );
}
```

## Example: Required & error

```tsx
import { Select, SelectItem } from '@dev-dga/react';

export default function Demo() {
  return (
    <Select label="الدولة" placeholder="اختر دولة" required error errorMessage="يرجى اختيار دولتك.">
      <SelectItem value="sa">المملكة العربية السعودية</SelectItem>
      <SelectItem value="ae">الإمارات العربية المتحدة</SelectItem>
      <SelectItem value="bh">البحرين</SelectItem>
    </Select>
  );
}
```

## Accessibility

المشغل زر مرتبط بالتسمية `label` الظاهرة، ويفتح قائمة listbox بتنقل لوحة المفاتيح من Radix. تنقل مفاتيح الأسهم التركيز بين الخيارات، وتنقله الكتابة إلى الخيار المطابق. يختار مفتاح Enter الخيار، ويغلق مفتاح Escape القائمة.

يعلن قارئ الشاشة النص المساعد والخطأ عبر `aria-describedby` و`aria-invalid`. تظهر القائمة المفتوحة داخل بوابة المزود، لذلك ترث الاتجاه والوضع الداكن.

## Questions

### متى أستخدم Select ومتى Dropdown؟

استخدم Select لاختيار واحد من قائمة قصيرة. واستخدم [القائمة المنسدلة Dropdown](/ar/components/dropdown) إذا احتاج المستخدم إلى البحث أو إلى أكثر من اختيار.

### كيف أحدد قيمة افتراضية؟

اضبط `defaultValue` على `value` الخيار المطلوب. وللتحكم في الحقل بنفسك، استخدم `value` مع `onValueChange`.

### كيف أقرأ القيمة المختارة؟

تعطيك `onValueChange` القيمة كنص، وليس `event`. وفي النموذج، أضف `name` واقرأ القيمة من `FormData`.

### كيف أضيف خيار "الكل"؟

اضبط `emptyOption="الكل"`. يصبح الخيار الأول، وقيمته نص فارغ.

### كيف أجعل القائمة من اليمين إلى اليسار؟

ضعها داخل `DgaProvider` مع `dir="rtl"`. تأخذ القائمة المفتوحة نفس الاتجاه.
