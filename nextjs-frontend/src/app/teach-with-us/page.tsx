import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";

import type { Metadata } from "next";
import TeachWithUs from "@/components/TeachWithUs";

export const metadata: Metadata = {
  title: "Teach French with Café French Club",
  description:
    "Interested in teaching French online or in person? Tell Café French Club about your teaching experience, preferred lesson format and availability.",
  alternates: {
    canonical: "/teach-with-us",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Main>
        <TeachWithUs />
        <Intro />
      </Main>
    </>
  );
}
