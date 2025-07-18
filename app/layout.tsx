import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico, Inter } from "next/font/google";
import "./globals.css";

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pacifico',
})

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BMT - Electrinno Topology Industries",
    template: "%s | BMT"
  },
  description: "Professional IT services including web development, mobile apps, software development, and digital marketing. Transform your business with our expert technology solutions.",
  keywords: ["IT services", "web development", "mobile apps", "software development", "digital marketing", "India"],
  authors: [{ name: "BMT" }],
  creator: "BMT",
  publisher: "BMT",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://itservicesindia.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://itservicesindia.com',
    title: 'BMT - Electrinno Topology Industries',
    description: 'Professional IT services including web development, mobile apps, software development, and digital marketing.',
    siteName: 'BMT',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'BMT',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BMT - Electrinno Topology Industries',
    description: 'Professional IT services including web development, mobile apps, software development, and digital marketing.',
    images: ['/images/twitter-image.jpg'],
    creator: '@itservicesindia',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-verification-code',
    yandex: 'yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "BMT",
              "description": "Electrinno Topology Industries offering web development, mobile apps, software development, and digital marketing services",
              "url": "https://itservicesindia.com",
              "logo": "https://itservicesindia.com/images/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-9876543210",
                "contactType": "customer service",
                "email": "info@itservicesindia.com",
                "availableLanguage": ["English", "Hindi"]
              },
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Mumbai",
                "addressRegion": "Maharashtra",
                "postalCode": "400001",
                "addressCountry": "India"
              },
              "sameAs": [
                "https://facebook.com/itservicesindia",
                "https://twitter.com/itservicesindia",
                "https://linkedin.com/company/itservicesindia",
                "https://instagram.com/itservicesindia"
              ],
              "service": [
                {
                  "@type": "Service",
                  "name": "Web Development",
                  "description": "Custom website and web application development"
                },
                {
                  "@type": "Service",
                  "name": "Mobile App Development",
                  "description": "iOS and Android mobile application development"
                },
                {
                  "@type": "Service",
                  "name": "Software Development",
                  "description": "Custom software solutions and enterprise applications"
                },
                {
                  "@type": "Service",
                  "name": "Digital Marketing",
                  "description": "SEO, social media marketing, and digital advertising"
                }
              ]
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}