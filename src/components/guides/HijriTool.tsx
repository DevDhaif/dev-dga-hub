'use client';

import { useState } from 'react';
import { Button, DatePicker } from '@dev-dga/react';
import type { Locale } from '@/lib/locale';

const COPY = {
  en: { label: 'Date', today: 'Today', hijri: 'Hijri', gregorian: 'Gregorian' },
  ar: { label: 'التاريخ', today: 'اليوم', hijri: 'هجري', gregorian: 'ميلادي' },
} as const;

const format = (date: Date, locale: Locale, calendar: 'islamic-umalqura' | 'gregory') =>
  new Intl.DateTimeFormat(`${locale}-SA-u-ca-${calendar}-nu-latn`, { dateStyle: 'full' }).format(
    date,
  );

export function HijriTool({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [date, setDate] = useState<Date | null>(null);

  return (
    <div className="hijri-tool">
      <div className="hijri-tool__input">
        <DatePicker
          label={t.label}
          value={date}
          onChange={setDate}
          defaultCalendar="hijri"
          showSecondaryCalendar
        />
        <Button variant="outline" onClick={() => setDate(new Date())}>
          {t.today}
        </Button>
      </div>
      <dl className="hijri-tool__result" aria-live="polite">
        <div>
          <dt>{t.hijri}</dt>
          <dd>{date ? format(date, locale, 'islamic-umalqura') : '-'}</dd>
        </div>
        <div>
          <dt>{t.gregorian}</dt>
          <dd>{date ? format(date, locale, 'gregory') : '-'}</dd>
        </div>
      </dl>
    </div>
  );
}
