---
title: Progress Indicator
slug: progress-indicator
category: Navigation
status: new
description: 'React stepper component for multi-step forms. Shows completed, current, and upcoming steps, horizontal or vertical, and works in Arabic RTL. Marks the current step for screen readers.'
seoTitle: 'React stepper for multi-step forms, with RTL'
updated: '2027-01-02'
---

Each `Step` declares its `state`: completed, current, or upcoming. Switch layout with `orientation` and the marker style with `appearance`.

## When to use

Use ProgressIndicator for flows with a fixed number of steps, such as a permit application with personal data, documents, review, and payment. Show it on every step so users know where they are and how much is left.

Use the vertical layout when steps have descriptions. For a percentage, use Progress.

## Example: Multi-step form

```tsx
import { useState } from 'react';
import {
  Button,
  ProgressIndicator,
  Step,
  StepContent,
  StepDescription,
  StepIndicator,
  StepTitle,
} from '@dev-dga/react';

const STEPS = ['Your details', 'Documents', 'Review'];

export default function Demo() {
  const [current, setCurrent] = useState(0);

  return (
    <div style={{ display: 'grid', gap: 24, inlineSize: 560, maxWidth: '100%' }}>
      <ProgressIndicator aria-label="Application steps">
        {STEPS.map((title, i) => (
          <Step
            key={title}
            state={i < current ? 'completed' : i === current ? 'current' : 'upcoming'}
          >
            <StepIndicator step={i + 1} />
            <StepContent>
              <StepTitle>{title}</StepTitle>
              {i < current && <StepDescription>Completed</StepDescription>}
              {i === current && <StepDescription>Current</StepDescription>}
            </StepContent>
          </Step>
        ))}
      </ProgressIndicator>
      <p aria-live="polite" style={{ margin: 0 }}>
        Step {current + 1} of {STEPS.length}
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <Button
          variant="secondary"
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
        >
          Back
        </Button>
        <Button disabled={current === STEPS.length - 1} onClick={() => setCurrent(current + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}
```

## Example: Horizontal steps

```tsx
import {
  ProgressIndicator,
  Step,
  StepIndicator,
  StepContent,
  StepTitle,
  StepDescription,
} from '@dev-dga/react';

export default function Demo() {
  return (
    <ProgressIndicator
      aria-label="Application progress"
      style={{ inlineSize: 640, maxWidth: '100%' }}
    >
      <Step state="completed">
        <StepIndicator step={1} />
        <StepContent>
          <a href="#details">
            <StepTitle>Your details</StepTitle>
          </a>
          <StepDescription>Completed</StepDescription>
        </StepContent>
      </Step>
      <Step state="current">
        <StepIndicator step={2} />
        <StepContent>
          <a href="#documents">
            <StepTitle>Upload documents</StepTitle>
          </a>
          <StepDescription>In progress</StepDescription>
        </StepContent>
      </Step>
      <Step state="upcoming">
        <StepIndicator step={3} />
        <StepContent>
          <StepTitle>Review</StepTitle>
        </StepContent>
      </Step>
      <Step state="upcoming">
        <StepIndicator step={4} />
        <StepContent>
          <StepTitle>Submit</StepTitle>
        </StepContent>
      </Step>
    </ProgressIndicator>
  );
}
```

## Example: Vertical steps

```tsx
import {
  ProgressIndicator,
  Step,
  StepIndicator,
  StepContent,
  StepTitle,
  StepDescription,
} from '@dev-dga/react';

export default function Demo() {
  return (
    <ProgressIndicator
      orientation="vertical"
      aria-label="Onboarding"
      style={{ inlineSize: 320, maxWidth: '100%' }}
    >
      <Step state="completed">
        <StepIndicator step={1} />
        <StepContent>
          <a href="#account">
            <StepTitle>Create account</StepTitle>
          </a>
          <StepDescription>Done 2 days ago</StepDescription>
        </StepContent>
      </Step>
      <Step state="completed">
        <StepIndicator step={2} />
        <StepContent>
          <a href="#verify">
            <StepTitle>Verify email</StepTitle>
          </a>
        </StepContent>
      </Step>
      <Step state="current">
        <StepIndicator step={3} />
        <StepContent>
          <a href="#profile">
            <StepTitle>Complete profile</StepTitle>
          </a>
          <StepDescription>Recommended</StepDescription>
        </StepContent>
      </Step>
      <Step state="upcoming">
        <StepIndicator step={4} />
        <StepContent>
          <StepTitle>Invite teammates</StepTitle>
        </StepContent>
      </Step>
    </ProgressIndicator>
  );
}
```

## Example: Dot appearance

```tsx
import { ProgressIndicator, Step, StepIndicator, StepContent, StepTitle } from '@dev-dga/react';

export default function Demo() {
  return (
    <ProgressIndicator
      appearance="dot"
      aria-label="Upload progress"
      style={{ inlineSize: 480, maxWidth: '100%' }}
    >
      <Step state="completed">
        <StepIndicator step={1} />
        <StepContent>
          <a href="#select">
            <StepTitle>Select</StepTitle>
          </a>
        </StepContent>
      </Step>
      <Step state="current">
        <StepIndicator step={2} />
        <StepContent>
          <a href="#upload">
            <StepTitle>Upload</StepTitle>
          </a>
        </StepContent>
      </Step>
      <Step state="upcoming">
        <StepIndicator step={3} />
        <StepContent>
          <StepTitle>Review</StepTitle>
        </StepContent>
      </Step>
    </ProgressIndicator>
  );
}
```

## Accessibility

The steps render as an ordered list, and the current step carries `aria-current="step"`. The number and the check mark are hidden from screen readers, so write the state of a finished step in `StepDescription`.

Keep step titles short and unique so they read well in the list.

## Questions

### How do I build a multi-step form in React?

Keep the step number in state, show the fields of that step, and compute the `state` of each `Step` from the number. The first example does this.

### How do I let the user go back to a finished step?

Wrap `StepTitle` in a link to that step. Keep the upcoming steps without links.

### How do I show the steps on a phone?

Use `orientation="vertical"` when the titles are long. With three or four short titles, `appearance="dot"` takes less space.

### What is the difference from Progress?

ProgressIndicator shows named steps. [Progress](/components/progress) shows a percentage, such as a file upload.
