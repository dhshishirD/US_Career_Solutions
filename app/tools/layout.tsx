import React from 'react';
import ToolsEngagementBar from '@/components/ToolsEngagementBar';

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolsEngagementBar />
    </>
  );
}
