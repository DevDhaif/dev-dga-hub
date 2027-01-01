---
title: Tabs
slug: tabs
category: Navigation
status: stable
description: 'Accessible React tabs built on Radix with a roving tablist, icons, full-width and flush styles, overflow handling, and Arabic labels. Arrow keys move between tabs.'
seoTitle: 'Tabs: accessible React tabs with a roving tablist'
updated: '2027-01-02'
---

Each `TabsTrigger` pairs with a `TabsContent` by `value`; `defaultValue` picks the first panel and arrow keys move between tabs.

## When to use

Use Tabs to split one page into related panels that share context, such as a request's details, documents, and history. Keep tab labels to one or two words and put the default panel first.

For switching views of the same data, use ContentSwitcher. For long content that all needs to be visible, use headings and Accordion.

## Example: Basic tabs

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@dev-dga/react';

export default function Demo() {
  return (
    <Tabs defaultValue="overview" style={{ inlineSize: 480, maxWidth: '100%' }}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        Quick summary of the service. Switch tabs with the arrow keys.
      </TabsContent>
      <TabsContent value="details">Full detail view - fields, attachments, history.</TabsContent>
      <TabsContent value="settings">Per-service preferences.</TabsContent>
    </Tabs>
  );
}
```

## Example: With leading icons

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@dev-dga/react';

const Home = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden
  >
    <path d="M3 10.5 12 3l9 7.5M5 9v11h14V9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Bell = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden
  >
    <path
      d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Gear = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden
  >
    <circle cx="12" cy="12" r="3" />
    <path
      d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Demo() {
  return (
    <Tabs defaultValue="overview" style={{ inlineSize: 480, maxWidth: '100%' }}>
      <TabsList>
        <TabsTrigger value="overview" startIcon={<Home />}>
          Overview
        </TabsTrigger>
        <TabsTrigger value="activity" startIcon={<Bell />}>
          Activity
        </TabsTrigger>
        <TabsTrigger value="settings" startIcon={<Gear />}>
          Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Icons sit before the label at a fixed 16px.</TabsContent>
      <TabsContent value="activity">Recent activity for this entity.</TabsContent>
      <TabsContent value="settings">Settings content.</TabsContent>
    </Tabs>
  );
}
```

## Example: Full-width

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@dev-dga/react';

export default function Demo() {
  return (
    <Tabs defaultValue="pending" style={{ inlineSize: 480, maxWidth: '100%' }}>
      <TabsList fullWidth>
        <TabsTrigger value="pending">Pending</TabsTrigger>
        <TabsTrigger value="approved">Approved</TabsTrigger>
        <TabsTrigger value="rejected">Rejected</TabsTrigger>
      </TabsList>
      <TabsContent value="pending">Equal-width triggers stretch to fill the row.</TabsContent>
      <TabsContent value="approved">Approved requests.</TabsContent>
      <TabsContent value="rejected">Rejected requests.</TabsContent>
    </Tabs>
  );
}
```

## Example: Arabic labels

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@dev-dga/react';

export default function Demo() {
  return (
    <Tabs defaultValue="overview" style={{ inlineSize: 480, maxWidth: '100%' }}>
      <TabsList>
        <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
        <TabsTrigger value="details">التفاصيل</TabsTrigger>
        <TabsTrigger value="settings">الإعدادات</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">ملخص سريع للخدمة. بدّل التبويبات بمفاتيح الأسهم.</TabsContent>
      <TabsContent value="details">عرض تفصيلي كامل والحقول والمرفقات.</TabsContent>
      <TabsContent value="settings">تفضيلات خاصة بالخدمة.</TabsContent>
    </Tabs>
  );
}
```

## Accessibility

Tabs follow the tabs pattern: `role="tablist"`, `role="tab"`, and `role="tabpanel"` with the selected tab exposed. The arrow keys move focus between tabs, Home and End jump to the ends, and the arrow keys follow the reading direction in RTL.

Give the list an `aria-label`. Overflowing tabs move into a "More" menu whose label you control with `moreLabel`.

## Questions

### How do I keep the selected tab in the URL?

Control `value` from the query string, and update the URL in `onValueChange`. Then a user can share the link to one tab.

### What happens when the tabs don't fit?

Set `overflow` on `TabsList`. The tabs that don't fit move into a menu, and `moreLabel` names it.

### Why do the arrow keys feel reversed in Arabic?

They follow the reading direction. In a right-to-left page, the left arrow moves to the next tab.

### Are hidden panels in the HTML?

Only the open panel is rendered. If a search engine must read a panel, set `forceMount` on `TabsContent` and hide it with CSS, or use headings in place of tabs.
