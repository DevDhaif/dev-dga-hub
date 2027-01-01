---
title: DateRangePicker
slug: date-range-picker
category: Form inputs
status: new
description: 'Accessible React date range picker for start and end dates on one calendar, with presets, Hijri and Gregorian views, and bounds. Shares the DatePicker core.'
seoTitle: 'DateRangePicker: React date range picker with Hijri support'
updated: '2027-01-02'
---

DateRangePicker selects a `{ start, end }` range and highlights the days between. It shares the Gregorian/Hijri toggle and calendar core with DatePicker.

## When to use

Use DateRangePicker for reporting periods, leave requests, booking windows, or any filter with a start and end. Offer presets such as "Last 30 days" for common ranges. If only one date is needed, use DatePicker.

Both pickers share the Hijri toggle, so the same range works with the Umm al-Qura calendar.

## Example: Basic

```tsx
import { DateRangePicker } from '@dev-dga/react';

export default function Demo() {
  return <DateRangePicker label="Trip dates" helperText="Pick a start and end date." />;
}
```

## Example: Presets (composition recipe)

```tsx
import { useState } from 'react';
import { DateRangePicker, Button, type DateRange } from '@dev-dga/react';

const atMidnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const today = atMidnight(new Date());
const daysAgo = (n: number) => {
  const d = atMidnight(new Date());
  d.setDate(d.getDate() - n);
  return d;
};

const presets: { label: string; range: DateRange }[] = [
  { label: 'Today', range: { start: today, end: today } },
  { label: 'Last 7 days', range: { start: daysAgo(6), end: today } },
  { label: 'Last 30 days', range: { start: daysAgo(29), end: today } },
  {
    label: 'This month',
    range: { start: new Date(today.getFullYear(), today.getMonth(), 1), end: today },
  },
];

export default function Demo() {
  const [value, setValue] = useState<DateRange | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {presets.map((p) => (
          <Button key={p.label} variant="secondary" size="sm" onClick={() => setValue(p.range)}>
            {p.label}
          </Button>
        ))}
      </div>
      <DateRangePicker label="Reporting period" value={value} onChange={setValue} />
    </div>
  );
}
```

## Example: Hijri calendar (Arabic)

```tsx
import { DateRangePicker } from '@dev-dga/react';

export default function Demo() {
  return <DateRangePicker label="تواريخ الرحلة" defaultCalendar="hijri" showSecondaryCalendar />;
}
```

## Accessibility

The range calendar uses the same keyboard model as DatePicker. Arrow keys move, Page Up and Page Down change months, and Enter selects the start and then the end. The selected span is announced.

The field label, helper text, and error follow the TextInput wiring. Presets are ordinary buttons, so they are reachable by keyboard.

## Questions

### How do I send the start and the end to the server?

Set `startName` and `endName`. Each one submits a Gregorian `YYYY-MM-DD` string, even when the calendar shows Hijri dates.

### When does `onChange` run?

After the user picks both dates, or with `null` when they clear the field. Picking only the start doesn't call it.

### How do I add "last 30 days"?

Render a row of buttons beside the field, and set `value` when the user presses one. The Presets example on this page shows the code.

### Can I show Hijri and Gregorian together?

Yes. Set `showSecondaryCalendar`, and each day shows the number from the other calendar.
