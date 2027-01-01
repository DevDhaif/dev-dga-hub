'use client';

import { useState } from 'react';
import { Button, SaudiRiyalSymbol } from '@dev-dga/react';
import type { Locale } from '@/lib/locale';

/** U+20C1 SAUDI RIYAL SIGN, Unicode 17.0. */
const RIYAL_CHARACTER = '\u20C1';

const COPY = {
  en: {
    character: 'Copy the character',
    official: 'Official files: SVG, PNG, EPS',
    officialUrl: 'https://www.sama.gov.sa/en-US/Currency/SRS/Pages/Guideline.aspx',
    copied: 'Copied.',
    failed: 'The browser blocked the copy. Use the code in the Unicode section.',
  },
  ar: {
    character: 'نسخ الرمز',
    official: 'الملفات الرسمية: SVG وPNG وEPS',
    officialUrl: 'https://www.sama.gov.sa/ar-sa/Currency/SRS/Pages/Guideline.aspx',
    copied: 'تم النسخ.',
    failed: 'المتصفح منع النسخ. استخدم الكود في قسم Unicode.',
  },
} as const;

export function RiyalTool({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [status, setStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(RIYAL_CHARACTER);
      setStatus(t.copied);
    } catch {
      setStatus(t.failed);
    }
  }

  return (
    <div className="riyal-tool">
      <div className="riyal-tool__preview">
        <SaudiRiyalSymbol size="3xl" />
      </div>
      <div>
        <div className="riyal-tool__actions">
          <Button onClick={copy}>{t.character}</Button>
          <Button asChild variant="outline">
            <a href={t.officialUrl} target="_blank" rel="noreferrer">
              {t.official}
            </a>
          </Button>
        </div>
        <p className="riyal-tool__status" role="status">
          {status}
        </p>
      </div>
    </div>
  );
}
