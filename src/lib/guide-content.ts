import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import type { Locale } from './locale';

export interface GuideSectionContent {
  id: string;
  title: string;
  body: string;
}

export interface GuideContent {
  seoTitle: string;
  description: string;
  lead: string;
  /** ISO date of the last check of the facts in the guide. */
  updated: string;
  sections: GuideSectionContent[];
}

// Headings carry an explicit id, so English and Arabic share anchors: `## Title {#id}`.
const HEADING_RE = /^## (.+?) \{#([a-z0-9-]+)\}$/gm;

export function getGuideContent(slug: string, locale: Locale): GuideContent {
  const file = join(process.cwd(), 'content', 'guides', `${slug}.${locale}.md`);
  if (!existsSync(file)) throw new Error(`Missing guide content: ${file}`);
  const { data, content } = matter(readFileSync(file, 'utf8'));
  for (const key of ['seoTitle', 'description', 'lead', 'updated']) {
    if (typeof data[key] !== 'string') throw new Error(`${file}: "${key}" must be a string`);
  }
  const headings = [...content.matchAll(HEADING_RE)];
  const sections = headings.map((h, i) => ({
    id: h[2],
    title: h[1],
    body: content.slice(h.index + h[0].length, headings[i + 1]?.index ?? content.length).trim(),
  }));
  return {
    seoTitle: data.seoTitle,
    description: data.description,
    lead: data.lead,
    updated: data.updated,
    sections,
  };
}
