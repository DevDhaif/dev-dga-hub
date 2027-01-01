import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuideArticle } from '@/components/guides/GuideArticle';
import { GUIDES } from '@/lib/guides';
import { getGuideContent } from '@/lib/guide-content';
import { pageSeo } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { seoTitle, description } = getGuideContent(slug, 'en');
  const seo = pageSeo(`/guides/${slug}`, 'en');
  return {
    title: { absolute: seoTitle },
    description,
    ...seo,
    openGraph: { ...seo.openGraph, type: 'article', title: seoTitle, description },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  if (!GUIDES.some((guide) => guide.slug === slug)) notFound();
  return <GuideArticle slug={slug} locale="en" />;
}
