import type { ReactElement, ReactNode } from 'react';
import Link from 'next/link';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { GUIDES } from '@/lib/guides';
import { getGuideContent } from '@/lib/guide-content';
import { toArabicPath } from '@/lib/locale-routes';
import type { Locale } from '@/lib/locale';
import { absoluteUrl, serializeJsonLd } from '@/lib/seo';
import { GuideCode, GuideLayout, GuideSection } from './GuideLayout';
import { HijriTool } from './HijriTool';
import { RiyalTool } from './RiyalTool';
import '../showcase/showcase.css';

const LABELS = {
  en: {
    eyebrow: 'Guide',
    index: 'Guides',
    toc: 'On this page',
    more: 'More guides',
    updated: 'Last checked',
  },
  ar: {
    eyebrow: 'دليل',
    index: 'الأدلة',
    toc: 'في هذه الصفحة',
    more: 'أدلة أخرى',
    updated: 'آخر مراجعة',
  },
} as const;

const WIDGETS: Record<string, (locale: Locale) => ReactNode> = {
  '[[hijri-tool]]': (locale) => <HijriTool locale={locale} />,
  '[[riyal-tool]]': (locale) => <RiyalTool locale={locale} />,
};

const MARKDOWN: Components = {
  table: ({ children }) => (
    <div className="prose-table-wrap">
      <table>{children}</table>
    </div>
  ),
  a: ({ href = '', children }) =>
    href.startsWith('/') ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>,
  code: ({ className, children }) =>
    !className && /^#[0-9A-F]{6}$/.test(String(children)) ? (
      <code className="guide-hex">
        <span aria-hidden style={{ background: String(children) }} />
        {children}
      </code>
    ) : (
      <code className={className}>{children}</code>
    ),
  // A fence's info string is "tsx app/layout.tsx": the language, then the tab label.
  pre: ({ children, node }) => {
    const code = (children as ReactElement<{ className?: string; children?: ReactNode }>).props;
    const lang = code.className?.replace('language-', '') ?? 'text';
    const meta = (node?.children[0] as { data?: { meta?: string } } | undefined)?.data?.meta;
    return <GuideCode label={meta ?? lang} lang={lang} code={String(code.children).trimEnd()} />;
  },
};

function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function GuideArticle({ slug, locale }: { slug: string; locale: Locale }) {
  const entry = GUIDES.find((guide) => guide.slug === slug);
  if (!entry) return null;
  const content = getGuideContent(slug, locale);
  const t = LABELS[locale];
  const href = (path: string) => (locale === 'ar' ? toArabicPath(path) : path);
  const url = absoluteUrl(href(`/guides/${slug}`));

  const trail = [
    { name: 'dev-dga', item: absoluteUrl(href('/')) },
    { name: t.index, item: absoluteUrl(href('/guides')) },
    { name: entry.title[locale], item: url },
  ];
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })),
  };
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: entry.title[locale],
    description: content.description,
    inLanguage: locale,
    dateModified: content.updated,
    url,
    mainEntityOfPage: url,
    author: {
      '@type': 'Person',
      name: 'Dhaifallah Alfarawi',
      url: 'https://devdhaif.vercel.app/',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([article, breadcrumbs]) }}
      />
      <GuideLayout
        eyebrow={t.eyebrow}
        title={entry.title[locale]}
        lead={content.lead}
        onThisPage={t.toc}
        toc={content.sections.map(({ id, title }) => ({ id, title }))}
        intro={
          <p className="guide-updated">
            {t.updated}:{' '}
            <time dateTime={content.updated}>{formatDate(content.updated, locale)}</time>
          </p>
        }
      >
        {content.sections.map((section) => (
          <GuideSection key={section.id} id={section.id} title={section.title}>
            {section.body.split(/^(\[\[[a-z-]+\]\])$/m).map((part, i) =>
              WIDGETS[part] ? (
                <div key={i}>{WIDGETS[part](locale)}</div>
              ) : (
                <div key={i} className="prose prose--wide guide-prose">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={MARKDOWN}>
                    {part}
                  </ReactMarkdown>
                </div>
              ),
            )}
          </GuideSection>
        ))}
        <nav className="guide-more" aria-label={t.more}>
          <h2 className="guide-more__title">{t.more}</h2>
          <ul>
            {GUIDES.filter((guide) => guide.slug !== slug).map((guide) => (
              <li key={guide.slug}>
                <Link href={href(`/guides/${guide.slug}`)}>{guide.title[locale]}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </GuideLayout>
    </>
  );
}
