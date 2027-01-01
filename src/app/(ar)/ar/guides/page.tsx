import type { Metadata } from 'next';
import { GuideList } from '@/components/guides/GuideList';
import { pageSeo } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'أدلة كود المنصات للمطورين وفرق العمل',
  description:
    'أدلة كود المنصات: بناء صفحة في Next.js وVite وLaravel، والجهات المطالبة بتطبيقه، والألوان والخطوط، ورمز الريال السعودي، ومكتبات React للعربية.',
  ...pageSeo('/guides', 'ar'),
};

export default function ArGuidesPage() {
  return (
    <div className="doc shell">
      <header className="doc__header">
        <p className="eyebrow">الأدلة</p>
        <h1 className="doc__title display">أدلة كود المنصات</h1>
        <p className="doc__lead">
          إجابات عن أسئلة الفرق التي تبني واجهة حكومية سعودية. كل دليل يذكر مصادره وتاريخ آخر
          مراجعة.
        </p>
      </header>
      <GuideList headingLevel="h2" />
    </div>
  );
}
