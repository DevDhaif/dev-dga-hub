import type { Metadata } from 'next';
import { GuideList } from '@/components/guides/GuideList';
import { pageSeo } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Platforms Code guides for developers and teams',
  description:
    'Guides to DGA Platforms Code: build a page in Next.js, Vite, or Laravel, who must apply it, colors and fonts, the Saudi riyal symbol, and React libraries for Arabic.',
  ...pageSeo('/guides', 'en'),
};

export default function GuidesPage() {
  return (
    <div className="doc shell">
      <header className="doc__header">
        <p className="eyebrow">Guides</p>
        <h1 className="doc__title display">Platforms Code guides</h1>
        <p className="doc__lead">
          Answers to the questions that teams ask when they build a Saudi government interface. Each
          guide shows its sources and the date of the last check.
        </p>
      </header>
      <GuideList headingLevel="h2" />
    </div>
  );
}
