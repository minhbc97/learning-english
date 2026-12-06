import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { Toaster } from '@/components/ui/sonner';
import { VI_COPY } from '@/copy/vi';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: VI_COPY.app.name,
  description: VI_COPY.app.tagline,
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: VI_COPY.app.name,
    statusBarStyle: 'default',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-[100dvh] bg-background font-sans text-foreground antialiased">
        <QueryProvider>{children}</QueryProvider>
        <Toaster position="top-center" theme="light" />
      </body>
    </html>
  );
}
