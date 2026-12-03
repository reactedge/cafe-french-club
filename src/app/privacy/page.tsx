import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";

import type { Metadata } from "next";
import Privacy from "@/components/Privacy";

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
        <Intro />
        <Privacy />
      </Main>
    </>
  );
}
