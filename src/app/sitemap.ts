import type { MetadataRoute } from 'next';
import { ALL_COMPONENTS } from '@/lib/catalog';
import { getComponentContent } from '@/lib/content';
import { GUIDES } from '@/lib/guides';
import { getGuideContent } from '@/lib/guide-content';
import { absoluteUrl } from '@/lib/seo';
import { LOCALIZED_PATHS, toArabicPath } from '@/lib/locale-routes';

export const dynamic = 'force-static';

// `lastModified` only where the content records a real date: Google ignores dates it can't trust.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; lastModified?: string }[] = [
    ...LOCALIZED_PATHS.map((path) => ({ path })),
    ...GUIDES.map(({ slug }) => ({
      path: `/guides/${slug}`,
      lastModified: getGuideContent(slug, 'en').updated,
    })),
    ...ALL_COMPONENTS.map(({ slug }) => ({
      path: `/components/${slug}`,
      lastModified: getComponentContent(slug)?.frontmatter.updated,
    })),
  ];

  return pages.flatMap(({ path, lastModified }) => {
    const languages = {
      en: absoluteUrl(path),
      ar: absoluteUrl(toArabicPath(path)),
      'x-default': absoluteUrl(path),
    };
    return [path, toArabicPath(path)].map((url) => ({
      url: absoluteUrl(url),
      lastModified,
      alternates: { languages },
    }));
  });
}
