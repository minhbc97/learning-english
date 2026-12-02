'use client';

import { useLinkStatus } from 'next/link';

export function LinkPendingBar() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return (
    <span
      aria-live="polite"
      aria-label="Đang tải trang"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 animate-pulse bg-primary"
    />
  );
}
