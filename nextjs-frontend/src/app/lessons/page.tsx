import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";
import Lessons from "@/components/Lessons";
import type { Metadata } from "next";
import Faq from "@/components/faq/Faq";

export const metadata: Metadata = {
  title: "French Lessons in Poole | Groups & One-to-One",
  description:
    "Learn French in Poole with a native tutor, from beginner to advanced. Try a free vocabulary challenge and explore small-group and one-to-one lessons.",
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
