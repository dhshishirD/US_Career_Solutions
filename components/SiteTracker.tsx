'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { sendTrackEvent, trackAction } from '@/lib/track-client';

export default function SiteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;

    const timer = window.setTimeout(() => {
      sendTrackEvent({ event_type: 'pageview', path: pathname });
    }, 250);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.includes('wa.me')) {
        trackAction('whatsapp_click');
      } else if (href === '/services' || href.startsWith('/services?')) {
        trackAction('services_click');
      } else if (href.includes('/api/starter-pack')) {
        trackAction('starter_pack_download');
      } else if (href.includes('/api/resume-templates/')) {
        trackAction('resume_template_download');
      }
    };

    document.addEventListener('click', onClick, { passive: true });
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
