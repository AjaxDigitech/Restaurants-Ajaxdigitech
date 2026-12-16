import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://restaurants.ajaxdigitech.com"),
  title: "Ajax Digitech — Restaurant Websites Portfolio | Hospitality Web Studio",
  description:
    "A curated portfolio of high-converting restaurant websites, reservation systems, and direct dining experiences engineered by Ajax Digitech.",
  keywords: [
    "restaurant web design",
    "hospitality website portfolio",
    "fine dining web development",
    "direct restaurant ordering",
    "Ajax Digitech",
  ],
  openGraph: {
    title: "Ajax Digitech — Restaurant Websites Portfolio",
    description:
      "Editorial web experiences and reservation-first digital systems crafted exclusively for restaurants and culinary groups.",
    url: "https://restaurants.ajaxdigitech.com",
    siteName: "Ajax Digitech",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajax Digitech — Restaurant Websites Portfolio",
    description:
      "Editorial web experiences and reservation-first digital systems crafted exclusively for restaurants and culinary groups.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-bg text-ink antialiased selection:bg-silver selection:text-black"
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
