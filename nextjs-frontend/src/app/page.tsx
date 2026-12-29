import SiteHeader from "@/components/common/SiteHeader";
import Main from "@/components/common/Main";
import Intro from "@/components/Intro";
import AboutMe from "@/components/AboutMe";
import PuzzleOfTheDay from "@/app/reactedge/widgets/PuzzleOfTheDay";
import IntentListener from "./Home/IntentListener";
import NewYearOffer from "./Home/NewYearOffer";
import TutorFinder from "./Home/TutorFinder";
import LessonOffers from "@/components/LessonOffers";
import VocabularyTrainer from "@/app/reactedge/widgets/VocabularyTrainer";
import { Card, CardContent } from "@/components/ui/card";
import Faq from "@/components/faq/Faq";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Main>
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <PuzzleOfTheDay />
          <IntentListener />
        </div>
        <NewYearOffer />
        <Intro />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AboutMe />

          <Card>
            <CardContent className="p-6">
              <VocabularyTrainer />
            </CardContent>
          </Card>
        </div>
        <LessonOffers />
        <TutorFinder />
        <Faq
          title="A few questions before we meet?"
          description="Discover Café French Club and a different way to learn French in Poole."
          entityId="home"
        />
      </Main>
    </>
  );
}
