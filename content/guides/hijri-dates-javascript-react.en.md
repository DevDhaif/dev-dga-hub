---
seoTitle: 'Hijri dates in JavaScript and React: format, convert, and date picker'
description: 'Show a Hijri date in JavaScript without a library, convert Hijri to Gregorian and back with Umm al-Qura, and add a Hijri date picker to a React form.'
lead: 'Show a Hijri date with one built-in function, convert it in both directions, and let the user pick it in a form. All the code uses Umm al-Qura, the calendar of Saudi Arabia.'
updated: '2027-01-02'
---

## Convert a date {#tool}

Pick a day. The switch inside the calendar changes between Hijri and Gregorian.

[[hijri-tool]]

## Show a Hijri date in JavaScript {#format}

`Intl.DateTimeFormat` is built into the browser and Node.js, so you don't need a library:

```ts hijri.ts
export function formatHijri(date: Date, language: 'ar' | 'en' = 'ar') {
  return new Intl.DateTimeFormat(`${language}-SA-u-ca-islamic-umalqura-nu-latn`, {
    dateStyle: 'long',
    timeZone: 'Asia/Riyadh',
  }).format(date);
}

formatHijri(new Date('2027-01-02T09:00:00Z')); // 24 رجب 1448 هـ
formatHijri(new Date('2027-01-02T09:00:00Z'), 'en'); // Rajab 24, 1448 AH
```

Name the calendar yourself. With `ar-SA` alone, the result depends on the browser or the server: Node.js 24 gives a Gregorian date.

Set `timeZone` too. Without it, a server in another time zone can show the day before or after.

## Convert Hijri to Gregorian {#convert}

`Intl` only formats. To convert in both directions, install the date package of React Aria:

```bash terminal
npm install @internationalized/date
```

```ts convert.ts
import {
  CalendarDate,
  GregorianCalendar,
  IslamicUmalquraCalendar,
  parseDate,
  toCalendar,
} from '@internationalized/date';

const ummAlQura = new IslamicUmalquraCalendar();

export function toHijri(gregorian: string) {
  const { year, month, day } = toCalendar(parseDate(gregorian), ummAlQura);
  return { year, month, day };
}

export function toGregorian(year: number, month: number, day: number) {
  const date = new CalendarDate(ummAlQura, year, month, day);
  if (date.year !== year || date.month !== month || date.day !== day) {
    throw new RangeError('This Hijri date does not exist.');
  }
  return toCalendar(date, new GregorianCalendar()).toString();
}

toHijri('2027-01-02'); // { year: 1448, month: 7, day: 24 }
toGregorian(1448, 9, 1); // '2027-02-08'
```

A Hijri month has 29 or 30 days. The package changes a day that doesn't exist to the last day of the month, so `toGregorian` checks for that and throws an error.

I compared the package with `Intl` in Node.js on 35,307 dates from 1883 to 2172, and every date matched. Its Umm al-Qura table covers the years 1300 to 1599.

## Add a Hijri date picker in React {#picker}

`DatePicker` from dev-dga has both calendars:

```tsx birth-date.tsx
import { DatePicker } from '@dev-dga/react';

export function BirthDate() {
  return (
    <DatePicker
      name="birthDate"
      label="Date of birth"
      defaultCalendar="hijri"
      showSecondaryCalendar
      maxValue={new Date()}
    />
  );
}
```

`showSecondaryCalendar` shows the day of the other calendar under each day. The form sends `birthDate` as a Gregorian `YYYY-MM-DD` text, even when the user picks a Hijri day. To install the library, read the [setup page](/installation). For all the props, read the [DatePicker page](/components/date-picker).

## Store one date {#store}

Store the Gregorian date, and make the Hijri text when you show it. Sorting, age, and database queries then work as usual.

To read a stored date, use `parseDateOnly('2027-01-02')` from `@dev-dga/react`. `new Date('2027-01-02')` reads it as UTC, so a user west of UTC sees January 1.

## Common questions {#questions}

### Why is my Hijri date one day off?

There are two usual reasons. The time zone is missing, or the code uses another Islamic calendar, such as `islamic-civil`. Use `islamic-umalqura`.

### Does it give the official start of Ramadan?

It gives the date in the Umm al-Qura calendar. The official start follows the moon sighting announcement, so it can differ by a day.

### How do I calculate an age from a Hijri birth date?

Convert the birth date to Gregorian, then calculate the age. A Hijri year is about 11 days shorter, so an age in Hijri years is higher.
