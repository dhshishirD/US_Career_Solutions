'use client';

import React from 'react';

type Props = {
  adKey: string;
  host: string;
  width: number;
  height: number;
  className?: string;
};

// Renders one Adsterra banner inside its own sandboxed iframe, so the ad
// script cannot touch the page and two banners do not clash on atOptions.
export default function AdBanner({ adKey, host, width, height, className }: Props) {
  const srcDoc = `<!DOCTYPE html><html><body style="margin:0;overflow:hidden"><script>atOptions={'key':'${adKey}','format':'iframe','height':${height},'width':${width},'params':{}};</script><script data-cfasync="false" src="https://${host}/22/${adKey}"></script></body></html>`;
  return (
    <iframe
      title="Advertisement"
      srcDoc={srcDoc}
      width={width}
      height={height}
      loading="lazy"
      scrolling="no"
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
      className={className}
      style={{ border: 0, width, height, maxWidth: '100%' }}
    />
  );
}
