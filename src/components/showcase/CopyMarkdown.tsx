'use client';

import { useState } from 'react';
import { useCopy } from '@/lib/i18n';

/** Copies the page source, so a user can paste it into an AI coding tool. */
export function CopyMarkdown({ slug }: { slug: string }) {
  const { c } = useCopy();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      const response = await fetch(`/md/${slug}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      await navigator.clipboard.writeText(await response.text());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(`/md/${slug}`, '_blank', 'noopener');
    }
  }

  return (
    <button type="button" className="cmp-link cmp-link--button" onClick={copy}>
      <span aria-live="polite">
        {copied ? c.component.copiedMarkdown : c.component.copyMarkdown}
      </span>
    </button>
  );
}
