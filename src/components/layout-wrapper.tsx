'use client';

import Image from 'next/image';

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen">
      <Image
        src="https://share.google.com/images/0OfY9Djnp1P5AuGgu"
        alt="Abstract background"
        fill
        className="object-cover z-0"
        data-ai-hint="abstract background"
      />
      <div className="absolute inset-0 bg-white/80 dark:bg-black/80 z-10" />
      <div className="relative z-20">{children}</div>
    </div>
  );
}
