// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 Rashtreeya / Innvt contributors.

import type { Metadata, Viewport } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dev.rashtreeya.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Rashtreeya — Read the record. See every side. Decide for yourself.',
  description:
    'Rashtreeya turns dense Parliamentary Bills, Budgets, Gazettes, and political speeches into calm, mother-tongue civic briefings — strictly non-partisan and 100% local-first.',
  icons: {
    icon: [{ url: '/rashtreeya-logo.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'Rashtreeya — Local-First Non-Partisan Civic & Political Literacy',
    description:
      'Read the record. See every side. Decide for yourself. Offline-first across all 22 Eighth Schedule Indian languages plus English and pluggable global packs.',
    url: siteUrl,
    siteName: 'Rashtreeya',
    type: 'website',
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <div className="tricolour-hairline" aria-hidden="true" />
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
