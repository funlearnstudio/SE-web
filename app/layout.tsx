import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  metadataBase: new URL('https://se.stevexlab.com'),
  title: { default: 'SE Programming Language — Simple at every level', template: '%s | SE Programming Language' },
  description: 'Official documentation for SE, a low-punctuation, safety-first programming language. Learn SE, browse the standard library, install the CLI, and build web applications.',
  icons: { icon: '/se-logo.png' },
  robots: { index: true, follow: true },
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  openGraph: {
    title: 'SE Programming Language — Simple at every level',
    siteName: 'SE Programming Language',
    description: 'Learn SE, browse all built-in modules, and try the browser playground.',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
