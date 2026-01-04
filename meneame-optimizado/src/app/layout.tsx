import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ProgressBar from "@/components/ProgressBar";

// Font optimisée avec next/font (self-hosted, pas de requête externe)
const inter = Inter({
  subsets: ["latin"],
  display: "swap", // Évite FOIT, réduit CLS
  variable: "--font-inter",
  preload: true,
});

// Metadata SEO complètes
export const metadata: Metadata = {
  title: {
    default: "Menéame - Noticias votadas por la comunidad",
    template: "%s | Menéame",
  },
  description:
    "Menéame es un sitio de noticias sociales donde los usuarios envían y votan las mejores historias de la web. Descubre las noticias más populares y recientes.",
  keywords: [
    "noticias",
    "actualidad",
    "comunidad",
    "votos",
    "enlaces",
    "España",
    "social news",
  ],
  authors: [{ name: "Menéame" }],
  creator: "Menéame",
  publisher: "Menéame",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://meneame.net",
    siteName: "Menéame",
    title: "Menéame - Noticias votadas por la comunidad",
    description:
      "Descubre las noticias más votadas por la comunidad hispanohablante.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Menéame - Noticias sociales",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Menéame - Noticias votadas por la comunidad",
    description:
      "Descubre las noticias más votadas por la comunidad hispanohablante.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

// Viewport optimisé pour mobile
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1a1a2e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        {/* Preconnect pour les ressources critiques */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* DNS prefetch pour optimiser les résolutions */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        {/* Progress bar pour navigation */}
        <Suspense fallback={null}>
          <ProgressBar />
        </Suspense>

        {/* Header avec navigation */}
        <Header />

        {/* Contenu principal */}
        <main className="flex-1 pt-8">
          {children}
        </main>

        {/* Footer */}
        <Footer />

        {/* Back to top button */}
        <BackToTop />
      </body>
    </html>
  );
}
