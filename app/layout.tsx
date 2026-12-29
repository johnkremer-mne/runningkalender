import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://runningkalender.vercel.app"),

  title: {
    default: "Montenegro Running Calendar 2027 | Road, Trail & Ultra Races",
    template: "%s | Montenegro Running Calendar",
  },

  description:
    "Find running races in Montenegro in 2027. Discover road races, half marathons, marathons, trail running events, mountain races and ultramarathons across Montenegro.",

  robots: {
    index: true,
    follow: true,
  },

  keywords: [
    "Montenegro Running Calendar",
    "Running Races Montenegro",
    "Montenegro Race Calendar",
    "Running Events Montenegro",
    "Montenegro Trail Running",
    "Trail Races Montenegro",
    "Road Races Montenegro",
    "Half Marathon Montenegro",
    "Marathon Montenegro",
    "Ultra Running Montenegro",
    "Mountain Running Montenegro",
    "Montenegro Running Events 2027",
    "Balkan Running Calendar",
  ],

  openGraph: {
    title: "Montenegro Running Calendar 2027",
    description:
      "Discover running races across Montenegro. Find road races, half marathons, marathons, trail races and ultramarathons in one calendar.",
    url: "https://runningkalender.vercel.app/",
    siteName: "Montenegro Running Calendar",
    locale: "en_US",
    type: "website",
  },

  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        {modal}

        {/* Google Analytics 4 */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-SH2NS5HZ2K"
        />

        <Script id="ga4-init">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-SH2NS5HZ2K');
          `}
        </Script>
      </body>
    </html>
  );
}