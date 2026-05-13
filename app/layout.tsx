import type { Metadata } from "next";
import { 
  Geist, 
  Geist_Mono, 
  Inter,
  Audiowide,
  Farsan,
  Iceberg,
  Merriweather,
  Quantico,
  Roboto_Slab,
  Workbench,
  Playwrite_DE_Grund_Guides
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const audiowide = Audiowide({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-audiowide",
});

const farsan = Farsan({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-farsan",
});

const iceberg = Iceberg({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-iceberg",
});

const merriweather = Merriweather({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-merriweather",
  style: ["normal", "italic"],
});

const quantico = Quantico({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-quantico",
  style: ["normal", "italic"],
});

const robotoSlab = Roboto_Slab({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});

const workbench = Workbench({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-workbench",
});

const playwrite = Playwrite_DE_Grund_Guides({
  weight: "400",
  variable: "--font-playwrite",
});

export const metadata: Metadata = {
  title: "Urbantrends | Custom Web Applications & API Development",
  description: "Urbantrends is a Nairobi-based software development company building custom web applications, APIs, and scalable digital solutions for startups and businesses.",
  keywords: ["software development", "Nairobi", "custom web applications", "API development", "scalable digital solutions"],
  alternates: {
    canonical: "https://urbantrends.dev/",
  },
  authors: [{ name: "Urbantrends" }],
  openGraph: {
    title: "Urbantrends | Custom Web Applications & API Development",
    description: "Scalable web apps, APIs, and digital systems built for growth.",
    url: "https://urbantrends.dev",
    siteName: "Urbantrends",
    images: [
      {
        url: "https://res.cloudinary.com/dvifkm1ex/image/upload/v1772021015/Urbantrends_8_uvrhze.svg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Urbantrends | Custom Web Applications & API Development",
    description: "Scalable web apps, APIs, and digital systems built for growth.",
    images: ["https://res.cloudinary.com/dvifkm1ex/image/upload/v1772021015/Urbantrends_8_uvrhze.svg"],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
};

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import Script from "next/script";
import { AuthProvider } from "@/components/auth-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://urbantrends.dev/#organization",
    "name": "Urbantrends",
    "legalName": "Urbantrends",
    "url": "https://urbantrends.dev",
    "logo": "https://res.cloudinary.com/dvifkm1ex/image/upload/v1772021015/Urbantrends_8_uvrhze.svg",
    "description": "Urbantrends is a Nairobi-based software development company providing custom web applications, APIs, and scalable digital solutions.",
    "foundingDate": "2024",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Nairobi",
      "addressCountry": "KE"
    },
    "sameAs": [
      "https://instagram.com/urbantrends_org",
      "https://x.com/urbantrends_org"
    ]
  };

  return (
    <html
      lang="en"
      className={cn(
        "h-full", 
        "antialiased", 
        geistSans.variable, 
        geistMono.variable, 
        inter.variable,
        audiowide.variable,
        farsan.variable,
        iceberg.variable,
        merriweather.variable,
        quantico.variable,
        robotoSlab.variable,
        workbench.variable,
        playwrite.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col">
        <link
          rel="preload"
          as="image"
          href="https://images.unsplash.com/photo-1563305096-9af2877f57f9?w=1920&q=80&auto=format&fit=crop"
          fetchPriority="high"
        />
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
        />
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
