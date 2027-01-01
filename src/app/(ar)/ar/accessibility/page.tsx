import type { Metadata } from 'next';
import { Accessibility } from '@/components/accessibility/Accessibility';
import { pageAlternates, shareImages } from '@/lib/seo';

const DESCRIPTION =
  'بيان إمكانية الوصول العلني لمكتبة @dev-dga: ما ندعمه، كيف نختبره (axe-core و Playwright)، وما يبقى على عاتقك. تقييم ذاتي دون تدقيق خارجي، والألوان ألوان الهيئة، ومنها أزواج قليلة يقل تباينها عن حد WCAG AA.';

export const metadata: Metadata = {
  title: 'مكونات React متاحة الوصول: كيف نختبرها',
  description: DESCRIPTION,
  keywords: [
    'WCAG 2.2',
    'مكونات React متاحة الوصول',
    'بيان إمكانية الوصول',
    'إمكانية وصول نظام تصميم سعودي',
    'إمكانية الوصول بالعربية و RTL',
  ],
  alternates: pageAlternates('/accessibility', 'ar'),
  openGraph: {
    images: shareImages('/accessibility', 'ar'),
    type: 'article',
    title: 'إمكانية الوصول · dev-dga',
    description: DESCRIPTION,
    locale: 'ar',
    alternateLocale: 'en',
    url: '/ar/accessibility',
  },
};

export default function ArAccessibility() {
  return <Accessibility />;
}
