import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";
import Culture from "@/components/Culture";
import Faq from "@/components/faq/Faq";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "French Culture and Traditions",
  description:
    "Discover French culture, traditions, humour and everyday life. Explore the French way of life while developing your language skills.",
  alternates: {
    canonical: "/culture",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Main>
        <Culture />
        <Intro />
        <Faq
          title="Beyond the French language"
          description="Explore French traditions, everyday life and the cultural differences that make learning French so interesting."
          entityId="culture"
        />
      </Main>
    </>
  );
}
