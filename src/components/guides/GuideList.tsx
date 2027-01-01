'use client';

import Link from 'next/link';
import { GUIDES } from '@/lib/guides';
import { useLocale } from '@/lib/locale-context';
import { useHref } from '@/lib/use-href';
import '../installation/installation.css';
import './guides.css';

export function GuideList({ headingLevel: Heading = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const locale = useLocale();
  const hrefFor = useHref();
  return (
    <ul className="guide-list">
      {GUIDES.map((guide) => (
        <li key={guide.slug} className="guide-card">
          <Heading className="guide-card__title">
            <Link href={hrefFor(`/guides/${guide.slug}`)}>{guide.title[locale]}</Link>
          </Heading>
          <p className="guide-card__summary">{guide.summary[locale]}</p>
        </li>
      ))}
    </ul>
  );
}
