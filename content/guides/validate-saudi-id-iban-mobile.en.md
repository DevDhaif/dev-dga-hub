---
seoTitle: 'Saudi national ID, IBAN, and phone number validation in JavaScript'
description: 'Regex and TypeScript functions to validate a Saudi national ID or Iqama, an IBAN with its check digits, and a mobile number, with a React form and the sources.'
lead: 'Four short functions for the numbers that most Saudi forms ask for. Each rule links to its source, and each function also accepts Arabic digits.'
updated: '2027-01-02'
---

## The rules {#rules}

| Number              | Format                                                  | Source                                                                             |
| ------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| National ID         | 10 digits, starts with 1                                | [SAMA Rulebook](https://rulebook.sama.gov.sa/en/node/2420)                         |
| Iqama (resident ID) | 10 digits, starts with 2                                | [SAMA Rulebook](https://rulebook.sama.gov.sa/en/node/2420)                         |
| IBAN                | 24 characters: `SA`, 2 check digits, bank code, account | [SAMA IBAN checker](https://www.sama.gov.sa/en-US/Services/pages/ibanchecker.aspx) |
| Mobile              | `+966`, then 5 and 8 more digits                        | [ITU filing](https://www.itu.int/itudoc/itu-t/number/s/sau/85619_ww9.doc)          |

These checks catch typing mistakes. They don't prove that the number exists or belongs to the user.

## Clean the text first {#clean}

People type Arabic digits, and paste numbers with spaces. Clean the text before each check:

```ts saudi-data.ts
/** Changes ٠-٩ and ۰-۹ to 0-9, and removes spaces, dashes, and direction marks. */
export function clean(value: string) {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[\s\-\u200E\u200F]/g, '')
    .toUpperCase();
}
```

## National ID and Iqama {#id}

```ts saudi-data.ts
export function isSaudiId(value: string) {
  return /^[12]\d{9}$/.test(clean(value));
}

/** Common Luhn check. It is not an official rule. */
export function passesLuhn(value: string) {
  const sum = [...clean(value)].reduce((total, digit, i) => {
    const n = i % 2 === 0 ? Number(digit) * 2 : Number(digit);
    return total + (n > 9 ? n - 9 : n);
  }, 0);
  return sum % 10 === 0;
}

isSaudiId('1000000008'); // true
passesLuhn('1000000008'); // true
passesLuhn('1000000009'); // false
```

The last digit is a check digit. SAMA says that the formula comes from the National Information Center, and its page doesn't publish it. Public code commonly uses the Luhn formula. Show a hint when `passesLuhn` fails, and don't block the user.

Other first digits exist for visitors, pilgrims, and entities. Accept them only if your service needs them.

## IBAN {#iban}

Move the first four characters to the end, change letters to numbers, and divide by 97. The rest must be 1:

```ts saudi-data.ts
export function isSaudiIban(value: string) {
  const iban = clean(value);
  if (!/^SA\d{4}[A-Z0-9]{18}$/.test(iban)) return false;

  const digits = (iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, (letter) =>
    String(letter.charCodeAt(0) - 55),
  );
  return [...digits].reduce((rest, digit) => (rest * 10 + Number(digit)) % 97, 0) === 1;
}

isSaudiIban('SA03 8000 0000 6080 1016 7519'); // true
isSaudiIban('SA04 8000 0000 6080 1016 7519'); // false
```

The example is a sample number. Ask users for the IBAN from their bank, and don't calculate one for them.

## Mobile number {#mobile}

Accept the forms that people type, and store one form:

```ts saudi-data.ts
/** Returns +9665XXXXXXXX, or null when it is not a Saudi mobile number. */
export function toSaudiMobile(value: string) {
  const match = /^(?:\+966|00966|966|0)?(5\d{8})$/.exec(clean(value));
  return match ? `+966${match[1]}` : null;
}

toSaudiMobile('050 000 0000'); // '+966500000000'
toSaudiMobile('٠٥٠٠٠٠٠٠٠٠'); // '+966500000000'
toSaudiMobile('0110000000'); // null
```

## Use them in a React form {#form}

```tsx payout-form.tsx
import { useState, type FormEvent } from 'react';
import { Button, TextInput } from '@dev-dga/react';
import { isSaudiIban, isSaudiId, toSaudiMobile } from './saudi-data';

type Field = 'id' | 'iban' | 'mobile';

export function PayoutForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = (field: Field) => String(data.get(field) ?? '');

    const next: typeof errors = {};
    if (!isSaudiId(text('id'))) next.id = 'Enter 10 digits that start with 1 or 2.';
    if (!isSaudiIban(text('iban')))
      next.iban = 'Check the IBAN. It starts with SA and has 24 characters.';
    if (!toSaudiMobile(text('mobile')))
      next.mobile = 'Enter a Saudi mobile number, such as 0500000000.';
    setErrors(next);
  }

  return (
    <form noValidate onSubmit={submit} style={{ display: 'grid', gap: 16 }}>
      <TextInput
        name="id"
        label="National ID or Iqama number"
        dir="ltr"
        inputMode="numeric"
        error={!!errors.id}
        errorMessage={errors.id}
      />
      <TextInput
        name="iban"
        label="IBAN"
        dir="ltr"
        error={!!errors.iban}
        errorMessage={errors.iban}
      />
      <TextInput
        name="mobile"
        type="tel"
        label="Mobile number"
        dir="ltr"
        autoComplete="tel"
        error={!!errors.mobile}
        errorMessage={errors.mobile}
      />
      <Button type="submit">Continue</Button>
    </form>
  );
}
```

`dir="ltr"` keeps the digits in order in an Arabic page. To install the library, read the [setup page](/installation). For server errors, read the [forms guide](/forms).

## Before you ship {#ship}

1. Check the values again on the server. A user can skip the code in the browser.
2. Keep these numbers out of URLs and logs. They are personal data.
3. To prove who the user is, use an identity service such as Nafath. A format check can't do that.
