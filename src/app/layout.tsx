import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ABC Marine Spare Part — Marine Spare Parts Supplier Worldwide",
  description:
    "Independent global supplier of genuine, OEM-equivalent and reconditioned marine spare parts. Main engines, pumps, valves, filters, electrical, navigation, safety and deck equipment — sourced, inspected and delivered to any port worldwide.",
  keywords: [
    "marine spare parts",
    "ship spare parts",
    "marine engine parts",
    "OEM marine parts",
    "reconditioned marine parts",
    "marine pumps",
    "marine valves",
    "ship supply",
    "marine procurement",
    "ABC Marine",
  ],
  authors: [{ name: "ABC Marine Spare Part" }],
  openGraph: {
    title: "ABC Marine Spare Part",
    description:
      "Genuine, OEM-equivalent and reconditioned marine spare parts delivered worldwide. 48h express dispatch from bonded warehouses.",
    siteName: "ABC Marine Spare Part",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ABC Marine Spare Part",
    description:
      "Genuine, OEM-equivalent and reconditioned marine spare parts delivered worldwide.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ABC Marine Spare Part',
    url: 'https://www.abcmarine.example',
    description:
      'Independent global supplier of genuine, OEM-equivalent and reconditioned marine spare parts delivered worldwide.',
    foundingDate: '2008',
    areaServed: 'Worldwide',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Office 2103, Dubai Maritime City',
      addressLocality: 'Dubai',
      addressCountry: 'AE',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+971-4-555-0199',
        contactType: 'sales',
        email: 'sales@abcmarine.com',
        availableLanguage: ['English', 'Arabic'],
      },
    ],
    sameAs: [
      'https://www.linkedin.com/company/abc-marine',
      'https://www.facebook.com/abcmarine',
      'https://www.instagram.com/abcmarine',
      'https://www.youtube.com/@abcmarine',
    ],
  };
  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ABC Marine Spare Part',
    url: 'https://www.abcmarine.example',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://www.abcmarine.example/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
