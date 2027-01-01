---
title: Button
slug: button
category: Actions & buttons
status: stable
description: 'Accessible React button for Saudi government platforms: nine variants, sizes, icons, a loading state, and asChild for router links. RTL and dark ready.'
seoTitle: 'Button: accessible React button with variants and loading'
updated: '2027-01-02'
---

Button triggers an action. Pick a `variant` and `size`, add `startIcon`/`endIcon` or `loading`, and use `asChild` to render a link that looks like a button.

## When to use

Use Button for an action that changes something: submit a form, open a dialog, confirm a step. For navigation to another page, use Link, or wrap a router link with `asChild` so it looks like a button but stays an anchor.

Reserve the `primary` variant for the one main action on a screen and use `secondary` or `outline` for the rest. The `destructive` variants flag irreversible actions such as deleting a record. In government forms, keep the primary action at the inline end of the row so it lands on the same side in Arabic and English.

For a toggle, such as a view or filter switch, set `aria-pressed`. The button shows the SDGA Selected fill, and screen readers announce it as pressed.

## Example: Variants

```tsx
import { Button } from '@dev-dga/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="black">Black</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  );
}
```

## Example: Sizes

```tsx
import { Button } from '@dev-dga/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
```

## Example: Icons & loading

```tsx
import { Button } from '@dev-dga/react';

const Download = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden
  >
    <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button startIcon={<Download />}>Download</Button>
      <Button variant="outline" loading>
        Saving
      </Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}
```

## Example: Arabic label

```tsx
import { Button } from '@dev-dga/react';

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button>تأكيد الطلب</Button>
      <Button variant="secondary">إلغاء</Button>
    </div>
  );
}
```

## Example: As a link (asChild)

```tsx
import { Button } from '@dev-dga/react';

export default function Demo() {
  return (
    <Button asChild>
      <a href="https://github.com/DevDhaif/dev-dga-hub" target="_blank" rel="noreferrer">
        Open the repository
      </a>
    </Button>
  );
}
```

## Example: Toggle (selected)

```tsx
import { useState } from 'react';
import { Button } from '@dev-dga/react';

export default function Demo() {
  const [view, setView] = useState<'list' | 'grid'>('list');
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Button variant="outline" aria-pressed={view === 'list'} onClick={() => setView('list')}>
        List
      </Button>
      <Button variant="outline" aria-pressed={view === 'grid'} onClick={() => setView('grid')}>
        Grid
      </Button>
    </div>
  );
}
```

## Accessibility

Button renders a native `<button>`, so focus, Enter, and Space work without extra wiring. While `loading` is set, the button exposes `aria-busy` and ignores clicks.

Icon-only buttons need an `aria-label`, because the icon alone gives screen readers nothing to announce. In `asChild` mode the disabled state uses `aria-disabled` and removes the element from the tab order; you must still block the underlying action yourself. A visible focus ring shows in light and dark mode.

## Questions

### How do I make a link look like a button?

Use `asChild` with your router's link: `<Button asChild><Link href="/apply">Apply</Link></Button>`. It stays a link, so users can open it in a second tab.

### How do I stop a double submit?

Set `loading` while the request runs. The button ignores clicks and announces that it is busy.

### How do I add an arrow that points forward in both languages?

Put the icon in `endIcon` and set `iconFlip`. The icon mirrors in an Arabic page.

### Which size does Platforms Code use?

Large is 40px high, medium is 32px, and small is 24px. Use large for the main action on a phone.
