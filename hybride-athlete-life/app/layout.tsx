import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  title: "Hybride Athlete Life - Train Smart. Train Hard.",
  description: "Science-backed training plans, video courses, and nutrition guides built for athletes who want strength + endurance.",
  keywords: "hybrid training, strength training, endurance training, fitness programs, meal plans, workout courses",
  openGraph: {
    title: "Hybride Athlete Life - Train Smart. Train Hard.",
    description: "Science-backed training plans, video courses, and nutrition guides built for athletes who want strength + endurance.",
    type: "website",
    url: process.env.NEXT_PUBLIC_APP_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hybride Athlete Life - Train Smart. Train Hard.",
    description: "Science-backed training plans, video courses, and nutrition guides built for athletes who want strength + endurance.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Analytics />
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
