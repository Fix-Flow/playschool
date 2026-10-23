import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Loader from "@/components/ui/Loader";
import CustomCursor from "@/components/ui/CustomCursor";
import Ambient from "@/components/ui/Ambient";
import Navbar from "@/components/layout/Navbar";
import GlobalInteractions from "@/components/layout/GlobalInteractions";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { SpeedInsights } from "@vercel/speed-insights/next";

const baloo2 = Baloo_2({
  variable: "--font-baloo-2",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const atop = localFont({
  src: "../../public/fonts/atop/Atop-R99O3.ttf",
  variable: "--font-atop",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://tinylearners.in"),
  title: "Tiny Learners Play School",
  description:
    "A warm, joyful space for children aged 1.5 to 5.5 years to play, explore, and grow.",
  keywords: [
    "Tiny Learners",
    "Tiny Learners Play School",
    "playschool",
    "preschool",
    "early childhood education",
    "play-based learning",
    "toddler school",
    "nursery school",
    "admissions",
    "kids school",
    "Siddipet",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Tiny Learners Play School",
    description:
      "A warm, joyful space for children aged 1.5 to 5.5 years to play, explore, and grow.",
    type: "website",
    locale: "en_IN",
    siteName: "Tiny Learners Play School",
    images: [
      {
        url: "/logo.png",
        width: 750,
        height: 750,
        alt: "Tiny Learners Play School Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiny Learners Play School",
    description:
      "A warm, joyful space for children aged 1.5 to 5.5 years to play, explore, and grow.",
    images: ["/logo.png"],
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
    <html lang="en" className={`${baloo2.variable} ${nunito.variable} ${atop.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Loader />
        <CustomCursor />
        <Ambient />
        <Navbar />

        <div className="flex-1 flex flex-col w-full overflow-x-hidden relative">
          {children}
          <Footer />
        </div>
        <GlobalInteractions />
        <WhatsAppButton />
        <SpeedInsights />
      </body>
    </html>
  );
}
