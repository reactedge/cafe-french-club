import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";
import Lessons from "@/components/Lessons";
import type { Metadata } from "next";
import Faq from "@/components/faq/Faq";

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
        <Faq
          title="What to expect from your French lessons"
          description="Find out how our lessons work, what they cost and how to get started."
          entityId="lessons"
        />
      </Main>
    </>
  );
}
