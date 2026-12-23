import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/globals.css';
import { SITE_CONFIG } from '@/content/site';
import { FloatingChakraCredits } from '@/components/common/FloatingChakraCredits';
import { SiteAudioProvider } from '@/components/common/SiteAudioContext';

const cinzelDecorative = localFont({
  src: '../fonts/cinzel_decorative-700.woff2',
  weight: '700',
  variable: '--font-cinzel-decorative',
  display: 'swap',
});

const cinzel = localFont({
  src: '../fonts/cinzel-600.woff2',
  weight: '600 700',
  variable: '--font-cinzel',
  display: 'swap',
});

const lato = localFont({
  src: [
    { path: '../fonts/lato-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/lato-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-lato',
  display: 'swap',
});

const cormorant = localFont({
  src: '../fonts/cormorant_garamond-400.woff2',
  weight: '400 700',
  variable: '--font-cormorant',
  display: 'swap',
});

const anton = localFont({
  src: '../fonts/anton-400.woff2',
  weight: '400',
  variable: '--font-org-anton',
  display: 'swap',
});

const oswald = localFont({
  src: '../fonts/oswald-500.woff2',
  weight: '500 700',
  variable: '--font-org-oswald',
  display: 'swap',
});

const plusJakarta = localFont({
  src: '../fonts/plus_jakarta_sans-400.woff2',
  weight: '400 700',
  variable: '--font-org-jakarta',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: '../fonts/jetbrains_mono-400.woff2',
  weight: '400 600',
  variable: '--font-org-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://chakravyuh.gita.edu.in'),
  title: `${SITE_CONFIG.EVENT_NAME} — ${SITE_CONFIG.SUBTITLE} | GITA Autonomous College`,
  description: `Official website for ${SITE_CONFIG.EVENT_NAME}, a National Level 24-Hour Hackathon hosted by GITA Autonomous College, Bhubaneswar, in association with BPUT, Odisha. Seven Gates. 24 Hours. ₹1,00,000 Prize Pool.`,
  keywords: [
    'Chakravyuh 2.0',
    'GITA Autonomous College',
    'BPUT Hackathon',
    'National Hackathon Odisha',
    'Engineering Hackathon 2027',
    'Student Hackathon Bhubaneswar',
  ],
  authors: [{ name: 'GITA CSE & Innovation Club' }],
  openGraph: {
    title: `${SITE_CONFIG.EVENT_NAME} — ${SITE_CONFIG.TAGLINE}`,
    description: 'Break the Chakravyuh. 24 Hours National Hackathon at GITA Autonomous College, Bhubaneswar.',
    url: 'https://chakravyuh.gita.edu.in',
    siteName: SITE_CONFIG.EVENT_NAME,
    images: [
      {
        url: '/assets/hero_kurukshetra_chariot.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.EVENT_NAME} Kurukshetra Banner`,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.EVENT_NAME} — ${SITE_CONFIG.TAGLINE}`,
    description: 'Break the Chakravyuh. 24 Hours National Hackathon at GITA Autonomous College, Bhubaneswar.',
    images: ['/assets/hero_kurukshetra_chariot.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#3A1D0E',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Hackathon',
    name: SITE_CONFIG.EVENT_NAME,
    startDate: SITE_CONFIG.EVENT_START,
    endDate: SITE_CONFIG.EVENT_END,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: SITE_CONFIG.VENUE.NAME,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.VENUE.ADDRESS,
        addressLocality: 'Bhubaneswar',
        addressRegion: 'Odisha',
        postalCode: '752054',
        addressCountry: 'IN',
      },
    },
    image: ['https://chakravyuh.gita.edu.in/assets/hero_kurukshetra_chariot.jpg'],
    description: `${SITE_CONFIG.EVENT_NAME} is a National Level 24-Hour Hackathon organized by GITA Autonomous College, Bhubaneswar.`,
    organizer: {
      '@type': 'Organization',
      name: SITE_CONFIG.ORGANIZER,
      url: 'https://gita.edu.in',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      validFrom: SITE_CONFIG.REGISTRATION_START,
    },
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preload" href="/assets/chakravyuh_intro.mp4" as="video" type="video/mp4" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${cinzelDecorative.variable} ${cinzel.variable} ${lato.variable} ${cormorant.variable} ${anton.variable} ${oswald.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} bg-cream-parchment text-navy-ink font-body antialiased selection:bg-gold-highlight selection:text-dark-chocolate overflow-x-clip`}
      >
        <SiteAudioProvider>
          {children}
          <FloatingChakraCredits />
        </SiteAudioProvider>
      </body>
    </html>
  );
}
