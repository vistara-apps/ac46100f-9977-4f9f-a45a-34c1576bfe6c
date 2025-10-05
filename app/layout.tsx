import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'PeakFrame - Premium Curated Galleries',
  description: 'Premium curated galleries, instant discovery—right in your wallet',
  openGraph: {
    title: 'PeakFrame',
    description: 'Premium curated galleries, instant discovery—right in your wallet',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
