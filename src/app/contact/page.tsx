import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";
import Contact from "@/components/Contact";
import Faq from "@/components/faq/Faq";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Your French Tutor in Poole",
  description:
    "Get in touch with Café French Club to discuss French lessons, availability and taster sessions. Discover a relaxed way to learn French in Poole.",
  alternates: {
    canonical: "/contact",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Main>
        <Contact />
        <Intro />
        <Faq
          title="Ready to start speaking French?"
          description="Find out how to get in touch, arrange your first lesson and choose the learning format that suits you."
          entityId="contact"
        />
      </Main>
    </>
  );
}
