import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ReactEdgeProvider } from "@reactedge/nextjs-adapter/integrations";
import "./globals.css";
import Footer from "@/components/footer/Footer";
import { CookieConsent } from "@reactedge/cookie-consent";
import "@reactedge/cookie-consent/styles.css";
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
          <ReactEdgeProvider>{children}</ReactEdgeProvider>
        </div>
        <Footer />
        <CookieConsent gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      </body>
    </html>
  );
}
