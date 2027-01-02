---
title: Select
slug: select
category: Form inputs
status: stable
description: 'React Select component for one choice from a list, with label, placeholder, default value, and error message. Works in forms, in Arabic RTL, and in dark mode. Built on Radix.'
seoTitle: 'React Select component with Arabic RTL support'
updated: '2027-01-02'
---

Compose `Select` with `SelectItem` children, each with a stable `value`. The dropdown inherits dark mode and RTL from the provider.

## When to use

Use Select when the user picks one option from a known list of roughly five to fifteen items, such as a region or a document type. For long lists that need searching, or for multi-select, use Dropdown. For four or fewer options, RadioGroup is faster to scan.

Pass a `placeholder` that describes the choice, not an instruction.

## Example: Country picker

```tsx
import { Select, SelectItem } from '@dev-dga/react';

export default function Demo() {
  return (
    <Select label="Country" placeholder="Choose a country">
      <SelectItem value="sa">Saudi Arabia</SelectItem>
      <SelectItem value="ae">United Arab Emirates</SelectItem>
      <SelectItem value="bh">Bahrain</SelectItem>
      <SelectItem value="kw">Kuwait</SelectItem>
      <SelectItem value="qa">Qatar</SelectItem>
      <SelectItem value="om">Oman</SelectItem>
    </Select>
  );
}
```

## Example: The 13 regions of Saudi Arabia

```tsx
import { Select, SelectItem } from '@dev-dga/react';

const REGIONS = [
  { value: 'riyadh', label: 'Riyadh' },
  { value: 'makkah', label: 'Makkah' },
  { value: 'madinah', label: 'Madinah' },
  { value: 'qassim', label: 'Qassim' },
  { value: 'eastern', label: 'Eastern Province' },
  { value: 'asir', label: 'Asir' },
  { value: 'tabuk', label: 'Tabuk' },
  { value: 'hail', label: 'Hail' },
  { value: 'northern-borders', label: 'Northern Borders' },
  { value: 'jazan', label: 'Jazan' },
  { value: 'najran', label: 'Najran' },
  { value: 'bahah', label: 'Al Bahah' },
  { value: 'jouf', label: 'Al Jouf' },
];

export default function Demo() {
  return (
    <Select name="region" label="Region" placeholder="Choose a region">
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
      label="Region"
      placeholder="Choose a region"
      defaultValue="riyadh"
      helperText="Used to route your request."
    >
      <SelectItem value="riyadh">Riyadh</SelectItem>
      <SelectItem value="makkah">Makkah</SelectItem>
      <SelectItem value="eastern" disabled>
        Eastern Province (unavailable)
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
    <Select
      label="Country"
      placeholder="Choose a country"
      required
      error
      errorMessage="Please select your country."
    >
      <SelectItem value="sa">Saudi Arabia</SelectItem>
      <SelectItem value="ae">United Arab Emirates</SelectItem>
      <SelectItem value="bh">Bahrain</SelectItem>
    </Select>
  );
}
```

## Example: Arabic (RTL)

```tsx
import { Select, SelectItem } from '@dev-dga/react';

export default function Demo() {
  return (
    <Select label="الدولة" placeholder="اختر دولة">
      <SelectItem value="sa">المملكة العربية السعودية</SelectItem>
      <SelectItem value="ae">الإمارات العربية المتحدة</SelectItem>
      <SelectItem value="bh">البحرين</SelectItem>
      <SelectItem value="kw">الكويت</SelectItem>
    </Select>
  );
}
```

## Accessibility

The trigger is a button linked to the visible `label`, and the list opens as a listbox with keyboard navigation from Radix: arrow keys move, typing jumps to a matching option, Enter selects, and Escape closes.

Helper text and errors are announced through `aria-describedby` and `aria-invalid`. The open list renders inside the provider portal, so it inherits direction and dark mode.

## Questions

### When do I use Select, and when Dropdown?

Use Select for one choice from a short list. Use [Dropdown](/components/dropdown) when the user needs to search or to pick more than one option.

### How do I set a default value?

Set `defaultValue` to the `value` of an item. To control the field yourself, set `value` and `onValueChange`.

### How do I read the selected value?

`onValueChange` gives you the value as text, not an event. In a form, set `name` and read the value from `FormData`.

### How do I add an "All" option?

Set `emptyOption="All"`. It becomes the first option, and its value is an empty string.

### How do I make it right-to-left?

Put it inside `DgaProvider` with `dir="rtl"`. The open list takes the same direction.
