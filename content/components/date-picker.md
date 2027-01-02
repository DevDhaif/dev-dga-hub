---
title: DatePicker
slug: date-picker
category: Form inputs
status: new
description: 'Accessible React date picker with an in-calendar Hijri (Umm al-Qura) and Gregorian toggle, min and max bounds, and Arabic support. Value is always a Date.'
seoTitle: 'DatePicker: React date picker with Hijri and Gregorian calendars'
updated: '2027-01-02'
---

DatePicker selects a single date, with an in-calendar Gregorian/Hijri toggle. The value is always `Date | null`; the Hijri view is display only.

## When to use

Use DatePicker for a single date such as a birth date, an appointment, or a document issue date. Saudi services often need both calendars: enable the Hijri view and `showSecondaryCalendar` so each day shows its counterpart.

Bound the range with `minValue` and `maxValue` to prevent invalid dates. For a start and end, use DateRangePicker.

## Example: Basic

```tsx
import { DatePicker } from '@dev-dga/react';

export default function Demo() {
  return <DatePicker label="Date of birth" helperText="Format: dd/mm/yyyy" />;
}
```

## Example: Hijri calendar (Arabic)

```tsx
import { DatePicker } from '@dev-dga/react';

export default function Demo() {
  return (
    <DatePicker
      label="التاريخ"
      defaultCalendar="hijri"
      showSecondaryCalendar
      helperText="التقويم الهجري (أم القرى) مع التاريخ الميلادي أسفل كل يوم."
    />
  );
}
```

## Example: Bounded range

```tsx
import { DatePicker } from '@dev-dga/react';

export default function Demo() {
  return (
    <DatePicker
      label="Appointment date"
      minValue={new Date(2024, 0, 1)}
      maxValue={new Date(2024, 11, 31)}
      helperText="Choose any day in 2024."
    />
  );
}
```

## Example: Controlled with readout

```tsx
import { useState } from 'react';
import { DatePicker } from '@dev-dga/react';

export default function Demo() {
  const [value, setValue] = useState<Date | null>(new Date(2024, 0, 15));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <DatePicker label="Visit date" value={value} onChange={setValue} />
      <small style={{ color: 'var(--ddga-text-secondary)' }}>
        Selected: {value ? value.toISOString().slice(0, 10) : '-'}
      </small>
    </div>
  );
}
```

## Accessibility

The calendar follows the grid pattern from React Aria. Arrow keys move between days, Page Up and Page Down change the month, and Escape closes the popover. The field label, helper text, and error are wired like TextInput, and the calendar toggle has an accessible name.

Dates are announced in the active calendar system, so Hijri users hear Hijri dates.

## Questions

### How do I open the calendar in Hijri?

Set `defaultCalendar="hijri"`. The user can still switch to Gregorian inside the calendar. To lock one calendar, set `calendar` instead, and the switch disappears.

### What does the form submit when the user picks a Hijri date?

With a `name`, the field submits a Gregorian `YYYY-MM-DD` string. `onChange` gives you a JavaScript `Date`. Store that value, and format it as Hijri only when you show it.

### Which Hijri calendar does it use?

Umm al-Qura, the official calendar in Saudi Arabia. To convert dates in code, read the [Hijri dates guide](/guides/hijri-dates-javascript-react).

### How do I read a date that the server sends?

Use `parseDateOnly('2027-01-02')`. `new Date('2027-01-02')` reads the text as UTC, so a user west of UTC sees the day before.

### How do I block past dates?

Set `minValue={new Date()}`. For a birth date, set `maxValue` to today.

### Why does `next build` stop on a page with a date picker?

This happens before version 1.10.2 when `cacheComponents` is on. Update the package. In an earlier version, wrap the date picker in `<Suspense>`.
