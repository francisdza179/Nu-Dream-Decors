import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/blocks/smooth-scroll-provider";
import { FloatingWhatsapp } from "@/components/blocks/floating-whatsapp";

export const metadata: Metadata = {
  title: {
    default: "Nu Dream Decors",
    template: "%s | Nu Dream Decors",
  },
  description:
    "Premium car accessories, interior upgrades, lighting enhancements, audio systems, sun films, and modification services in Chennai.",
  metadataBase: new URL("https://nudreamdecors.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Nu Dream Decors",
    images: ["/og-image.jpg"],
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