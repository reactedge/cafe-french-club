import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@reactedge/contactus/styles.css";
import "@reactedge/categoryfaq/styles.css";
import "@reactedge/megamenu/styles.css";
import "@reactedge/usp/styles.css";
import "./globals.css";
import Footer from "@/components/footer/Footer";
import CookieConsent from "@/components/cookieconsent/CookieConsent";
import { getSiteUrl } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "French Lessons in Poole | Café French Club",
    template: "%s | Café French Club",
  },
  description:
    "Learn conversational French in Poole with a native French tutor. Enjoy games, puzzles and speaking practice. Group lessons £5, private lessons £20 per hour.",
  openGraph: {
    siteName: "Café French Club",
    title: "French Lessons in Poole | Café French Club",
    description:
      "Learn conversational French through games, puzzles and speaking practice.",
    url: getSiteUrl(),
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
