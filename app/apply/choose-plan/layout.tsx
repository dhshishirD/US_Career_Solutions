import type { Metadata } from 'next';

// Checkout/plan-selection page, reached through per-job URLs with query parameters.
// Keep it out of the search index so crawl budget goes to real content pages.
export const metadata: Metadata = {
  title: 'Choose a Plan | US Career Solutions',
  robots: { index: false, follow: false },
};

export default function ChoosePlanLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
