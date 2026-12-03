import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";
import AboutMe from "@/components/AboutMe";
import LessonOffers from "@/components/LessonOffers";
import Vocabularytrainer from "@/components/reactedge/Vocabularytrainer";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Main>
        <Intro />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AboutMe />

          <Card>
            <CardContent className="p-6">
              <Vocabularytrainer />
            </CardContent>
          </Card>
        </div>
        <LessonOffers />
      </Main>
    </>
  );
}
