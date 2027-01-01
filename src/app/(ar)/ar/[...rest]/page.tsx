import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

// Without a matching route, Next.js can't pick a root layout and sends its unstyled 404.
export default function UnknownPage() {
  notFound();
}
