import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ALL_COMPONENTS } from '@/lib/catalog';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_COMPONENTS.map(({ slug }) => ({ slug }));
}

// The same text as the HTML page, so search engines must not index it twice.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = readFileSync(join(process.cwd(), 'content', 'components', `${slug}.md`), 'utf8');
  return new Response(`${source.trimEnd()}\n\nSource: ${absoluteUrl(`/components/${slug}`)}\n`, {
    headers: { 'content-type': 'text/markdown; charset=utf-8', 'x-robots-tag': 'noindex' },
  });
}
