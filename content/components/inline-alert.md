---
title: Inline Alert
slug: inline-alert
category: Feedback
status: stable
description: 'React alert component for messages inside the page: info, success, warning, and error, with a title, action buttons, and a close button. Works in Arabic RTL and dark mode.'
seoTitle: 'React alert component: InlineAlert with RTL'
updated: '2027-01-02'
---

InlineAlert highlights a message without leaving the page. Set `type` for the meaning, pass a `title`, and add `onClose` to make it dismissible.

## When to use

Use InlineAlert to explain something about the content next to it. Examples: a validation summary above a form, a maintenance notice, or a success confirmation after saving. Set `type` to match the meaning and keep the text to one or two sentences.

For a page-wide system message, use Notification. For a transient confirmation, use NotificationToast.

## Example: Basic

```tsx
import { InlineAlert } from '@dev-dga/react';

export default function Demo() {
  return (
    <InlineAlert type="info" title="Your application is under review">
      We will notify you by email once a decision has been made. This usually takes 3–5 business
      days.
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
      <InlineAlert type="neutral" title="Draft saved">
        Your changes are kept locally until you submit.
      </InlineAlert>
      <InlineAlert type="info" title="New dataset available">
        The national addresses registry was updated this morning.
      </InlineAlert>
      <InlineAlert type="success" title="Permit approved">
        Your building permit is now active.
      </InlineAlert>
      <InlineAlert type="warning" title="Session expiring soon">
        You will be signed out in 5 minutes unless you continue.
      </InlineAlert>
      <InlineAlert type="destructive" title="Payment failed">
        We could not charge your card. Update your details and try again.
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
        <InlineAlert type="destructive" live="assertive" title="Your request was not sent">
          Enter the request number, then try again.
        </InlineAlert>
      )}
      <TextInput
        name="number"
        label="Request number"
        error={failed}
        errorMessage="Enter the request number."
      />
      <Button type="submit">Send</Button>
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
      title="Verify your national ID"
      onClose={() => {}}
      actions={
        <>
          <InlineAlertAction>Verify now</InlineAlertAction>
          <InlineAlertAction>Remind me later</InlineAlertAction>
        </>
      }
    >
      Some services stay locked until your identity is verified with Absher.
    </InlineAlert>
  );
}
```

## Example: Arabic (RTL)

```tsx
import { InlineAlert, InlineAlertAction } from '@dev-dga/react';

export default function Demo() {
  return (
    <InlineAlert
      type="success"
      appearance="color"
      title="تم تقديم طلبك بنجاح"
      actions={<InlineAlertAction>عرض الطلب</InlineAlertAction>}
    >
      سنرسل إليك إشعارًا عند تحديث حالة الطلب.
    </InlineAlert>
  );
}
```

## Accessibility

Screen readers announce the alert only when you set `live`. `live="assertive"` renders `role="alert"` and interrupts; `live="polite"` renders `role="status"` and waits. The icon is decorative, so the title and the text must carry the meaning.

The dismiss button has an accessible name. Place the alert near the content it describes so the reading order makes sense.

## Questions

### When do I use InlineAlert, and when a toast?

Use InlineAlert when the message must stay next to the content. Use [NotificationToast](/components/notification-toast) for a short confirmation that disappears, by default after four seconds.

### How do I show an error message in a form?

Put the alert above the fields with `type="destructive"` and `live="assertive"`, and keep the message of each field under it. The form example shows both.

### Which type do I choose?

Use `info` for information, `success` for a finished action, `warning` for a risk that the user can avoid, and `destructive` for a failure. Use `neutral` for the rest.

### How do I close it?

Set `onClose`, and a close button appears. To control it yourself, set `open` too.

### How do I give it a colored background?

Set `appearance="color"`. The default is white.
