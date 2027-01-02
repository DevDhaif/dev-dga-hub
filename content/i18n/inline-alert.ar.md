---
description: 'مكون رسالة تنبيه في React داخل الصفحة: معلومة، ونجاح، وتحذير، وخطأ، مع عنوان وأزرار وزر إغلاق. يعمل بالعربية من اليمين إلى اليسار وفي الوضع الداكن.'
seoTitle: 'رسالة تنبيه في React: مكون InlineAlert بالعربية'
---

يعرض InlineAlert رسالة بارزة دون أن يغادر المستخدم الصفحة. حدد `type` بحسب معنى الرسالة، ومرر `title`. وأضف `onClose` لجعل التنبيه قابلاً للإغلاق.

## When to use

استخدم InlineAlert لشرح شيء عن المحتوى المجاور: ملخص أخطاء فوق نموذج، أو إشعار صيانة الخدمة، أو تأكيد نجاح بعد الحفظ. اضبط `type` ليطابق معنى الرسالة، وأبق النص في جملة أو جملتين.

لرسالة على مستوى الصفحة كلها، استخدم Notification. لتأكيد عابر، استخدم NotificationToast.

## Example: Basic

```tsx
import { InlineAlert } from '@dev-dga/react';

export default function Demo() {
  return (
    <InlineAlert type="info" title="طلبك قيد المراجعة">
      سنشعرك عبر البريد الإلكتروني بمجرد اتخاذ قرار. يستغرق ذلك عادةً من 3 إلى 5 أيام عمل.
    </InlineAlert>
  );
}
```

## Example: Semantic types

```tsx
import { InlineAlert } from '@dev-dga/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <InlineAlert type="neutral" title="تم حفظ المسودة">
        تحفظ تغييراتك محلياً حتى تقوم بالإرسال.
      </InlineAlert>
      <InlineAlert type="info" title="مجموعة بيانات جديدة متاحة">
        جرى تحديث سجل العناوين الوطني هذا الصباح.
      </InlineAlert>
      <InlineAlert type="success" title="تمت الموافقة على التصريح">
        أصبح تصريح البناء الخاص بك نشطاً الآن.
      </InlineAlert>
      <InlineAlert type="warning" title="الجلسة على وشك الانتهاء">
        سيتم تسجيل خروجك خلال 5 دقائق ما لم تتابع.
      </InlineAlert>
      <InlineAlert type="destructive" title="فشل الدفع">
        تعذر خصم المبلغ من بطاقتك. حدث بياناتك وحاول مرة أخرى.
      </InlineAlert>
    </div>
  );
}
```

## Example: Error message in a form

```tsx
import { useState, type FormEvent } from 'react';
import { Button, InlineAlert, TextInput } from '@dev-dga/react';

export default function Demo() {
  const [failed, setFailed] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const number = new FormData(event.currentTarget).get('number');
    setFailed(!number);
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      style={{ display: 'grid', gap: 16, inlineSize: 420, maxWidth: '100%' }}
    >
      {failed && (
        <InlineAlert type="destructive" live="assertive" title="لم يرسل الطلب">
          أدخل رقم الطلب ثم حاول مرة أخرى.
        </InlineAlert>
      )}
      <TextInput name="number" label="رقم الطلب" error={failed} errorMessage="أدخل رقم الطلب." />
      <Button type="submit">إرسال</Button>
    </form>
  );
}
```

## Example: Actions & dismissible

```tsx
import { InlineAlert, InlineAlertAction } from '@dev-dga/react';

export default function Demo() {
  return (
    <InlineAlert
      type="warning"
      title="وثق هويتك الوطنية"
      onClose={() => {}}
      actions={
        <>
          <InlineAlertAction>وثق الآن</InlineAlertAction>
          <InlineAlertAction>ذكرني لاحقاً</InlineAlertAction>
        </>
      }
    >
      تبقى بعض الخدمات مقفلة حتى يتم التحقق من هويتك عبر أبشر.
    </InlineAlert>
  );
}
```

## Accessibility

يعلن قارئ الشاشة التنبيه فقط إذا ضبطت `live`. تعرض `live="assertive"` القيمة `role="alert"` وتقاطع القراءة، وتعرض `live="polite"` القيمة `role="status"` وتنتظر. الأيقونة زخرفية، لذلك اكتب المعنى في العنوان والنص.

لزر الإغلاق اسم متاح. ضع التنبيه قرب المحتوى الذي يصفه ليبقى ترتيب القراءة منطقياً.

## Questions

### متى أستخدم InlineAlert ومتى الإشعار المنبثق (Toast)؟

استخدم InlineAlert إذا كانت الرسالة تبقى بجانب المحتوى. واستخدم [NotificationToast](/ar/components/notification-toast) لتأكيد قصير يختفي، بعد أربع ثوان افتراضياً.

### كيف أعرض رسالة خطأ في نموذج؟

ضع التنبيه فوق الحقول مع `type="destructive"` و`live="assertive"`، وأبق رسالة كل حقل تحته. مثال النموذج يعرض الاثنين.

### أي نوع أختار؟

`info` للمعلومة، و`success` لعملية اكتملت، و`warning` لخطر يستطيع المستخدم تجنبه، و`destructive` لعملية فشلت. واستخدم `neutral` لغير ذلك.

### كيف أغلق التنبيه؟

اضبط `onClose` ويظهر زر الإغلاق. وللتحكم فيه بنفسك، استخدم `open` أيضاً.

### كيف أضيف خلفية ملونة؟

اضبط `appearance="color"`. الخلفية الافتراضية بيضاء.
