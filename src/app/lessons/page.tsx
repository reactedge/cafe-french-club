import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";
import Lessons from "@/components/Lessons";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conversational French Classes in Poole",
  description:
    "Learn French with a native French tutor in Poole. Enjoy conversation, games and pronunciation practice. Group classes £5, private lessons £20 per hour.",
  alternates: {
    canonical: "/lessons",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Main>
        <Lessons />
        <Intro />
      </Main>
    </>
  );
}
