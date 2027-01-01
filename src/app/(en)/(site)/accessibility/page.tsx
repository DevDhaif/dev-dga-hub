import type { Metadata } from 'next';
import { Accessibility } from '@/components/accessibility/Accessibility';
import { pageAlternates, shareImages } from '@/lib/seo';

const DESCRIPTION =
  'The public accessibility statement for the @dev-dga design system: what we support, how we test it (axe-core + Playwright), and what stays your responsibility. Self-assessed, not third-party audited; colors follow DGA, including a few pairs below the WCAG AA contrast ratio.';

export const metadata: Metadata = {
  title: 'Accessible React components: how we test them',
  description: DESCRIPTION,
  keywords: [
    'WCAG 2.2',
    'accessible React components',
    'accessibility statement',
    'Saudi design system accessibility',
    'RTL Arabic accessibility',
    'DGA Platforms Code accessibility',
    'ARIA React library',
  ],
  alternates: pageAlternates('/accessibility', 'en'),
  openGraph: {
    images: shareImages('/accessibility', 'en'),
    type: 'article',
    title: 'Accessibility · dev-dga',
    description: DESCRIPTION,
    locale: 'en',
    alternateLocale: 'ar',
    url: '/accessibility',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Accessibility · dev-dga',
    description: DESCRIPTION,
  },
};

export default function AccessibilityPage() {
  return <Accessibility />;
}
