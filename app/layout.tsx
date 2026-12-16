import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/blocks/smooth-scroll-provider";
import { FloatingWhatsapp } from "@/components/blocks/floating-whatsapp";

export const metadata: Metadata = {
  title: {
    default: "Nu Dream Decors | Premium Car Accessories & Upgrades in Chennai",
    template: "%s | Nu Dream Decors",
  },
  description:
    "Premium car accessories, interior upgrades, lighting enhancements, audio systems, sun films, and modification services in Chennai.",

  metadataBase: new URL("https://nu-dream-decors.vercel.app"),

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Nu Dream Decors",
    title: "Nu Dream Decors | Premium Car Accessories & Upgrades in Chennai",
    description:
      "Premium car accessories, interior upgrades, lighting enhancements, audio systems, sun films, and modification services in Chennai.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nu Dream Decors car accessories studio in Chennai",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Nu Dream Decors | Premium Car Accessories & Upgrades in Chennai",
    description:
      "Premium car accessories, interior upgrades, lighting enhancements, audio systems, sun films, and modification services in Chennai.",
    images: [
      {
        url: "/og-image.jpg",
        alt: "Nu Dream Decors car accessories studio in Chennai",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Oswald:wght@500;600;700&family=Teko:wght@500;600;700&family=Anton&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-graphite font-sans text-warm-white antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        <FloatingWhatsapp />
      </body>
    </html>
  );
}
