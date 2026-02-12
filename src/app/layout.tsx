import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexus Solutions | Transform Your Business",
  description: "Nexus Solutions provides cutting-edge digital transformation services, innovative technology solutions, and expert consulting to help businesses thrive in the modern era.",
  keywords: ["business solutions", "digital transformation", "consulting", "technology", "innovation"],
  authors: [{ name: "Nexus Solutions" }],
  creator: "Nexus Solutions",
  metadataBase: new URL("https://nexussolutions.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexussolutions.com",
    siteName: "Nexus Solutions",
    title: "Nexus Solutions | Transform Your Business",
    description: "Cutting-edge digital transformation services for modern businesses",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nexus Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus Solutions | Transform Your Business",
    description: "Cutting-edge digital transformation services for modern businesses",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
