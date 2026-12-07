import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono, Titan_One } from 'next/font/google';
import './globals.css';
import { CookieBanner } from '@/components/CookieBanner';
import { JsonLd } from '@/components/JsonLd';
import { organization, SHARE_IMAGE, SITE_NAME, SITE_URL, website } from '@/lib/seo';
import { PLANS } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--ff-inter', display: 'swap' });
// Variable font (every weight from 100 to 900): the footer wordmark morphs along its weight axis
const tight = Inter_Tight({ subsets: ['latin'], variable: '--ff-tight', display: 'swap' });
// The brand display face (Titan One, SIL Open Font License: free for commercial and web use), close to the logo's
// letters. A few brand moments only (hero word, plan names, footer name), never running text.
const brandFace = Titan_One({ subsets: ['latin'], weight: '400', variable: '--ff-brand', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--ff-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'ISP Billing & Management Software in Nigeria | ISPDock',
  description: `Billing, payments, customers, support and your network in one platform built for Nigerian internet service providers. From ₦${PLANS[0].price.toLocaleString('en')} a month.`,
  applicationName: SITE_NAME,
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' }, apple: '/logo.png' },
  openGraph: { siteName: SITE_NAME, locale: 'en_NG', type: 'website', images: [SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', images: [SHARE_IMAGE.url] },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};

// Before the first paint: mark that scripts run (reveal styles) and apply a theme the visitor picked earlier
const BOOT = "document.documentElement.classList.add('js');try{var t=localStorage.getItem('ispdock-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${inter.variable} ${tight.variable} ${mono.variable} ${brandFace.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <JsonLd data={[organization, website]} />
      </head>
      {/* browser extensions add attributes to body before React loads */}
      <body suppressHydrationWarning>{children}<CookieBanner /></body>
    </html>
  );
}
