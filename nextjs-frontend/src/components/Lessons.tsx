import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card";
import LessonLevel from "./Lessons/LessonLevel";

export default function Lessons() {
    return (
        <section
            aria-labelledby="lesson-levels-title"
            className="px-6 pt-8"
        >
            <h3
                id="lesson-levels-title"
                className="font-serif text-3xl text-primary"
            >
                Find your level
            </h3>

            <div className="mt-6 grid gap-5">
                <LessonLevel
                    level="beginner"
                    title="Beginner French"
                    gameTitle="Beginner vocabulary"
                    borderColour="#5C7968"
                    tint="#EFF5F0"
                >
                    <p>
                        <strong>Say your first few sentences.</strong> If you’re
                        new to French or coming back after a long break, practise
                        introducing yourself, asking simple questions and getting
                        comfortable with French sounds.
                    </p>
                    <p>
                        <strong>In a lesson</strong>, play the customer at a French
                        market and ask what’s in season or how much something costs.
                    </p>
                </LessonLevel>

                <LessonLevel
                    level="intermediate"
                    title="Intermediate French"
                    gameTitle="Intermediate vocabulary"
                    borderColour="#496A8C"
                    tint="#EEF3F8"
                >
                    <p>
                        <strong>Keep the conversation going.</strong> If you can
                        get by in French but get stuck on follow-up questions,
                        practise telling stories, giving opinions and finding
                        another way to say something when a word escapes you.
                    </p>
                    <p>
                        <strong>In a lesson</strong>, tell the story of a holiday
                        that didn’t go to plan and answer questions about what
                        happened next.
                    </p>
                </LessonLevel>

                <LessonLevel
                    level="advanced"
                    title="Advanced French"
                    gameTitle="Advanced vocabulary"
                    borderColour="#85304B"
                    tint="#F8EEF2"
                >
                    <p>
                        <strong>Express yourself with more nuance.</strong> If you
                        already hold conversations in French, practise using
                        idiomatic expressions, choosing the right tone and making
                        your point more precisely.
                    </p>
                    <p>
                        <strong>In a lesson</strong>, discuss a short French radio
                        clip, then practise how you’d disagree with the speaker
                        over coffee or in a work meeting.
                    </p>
                </LessonLevel>

                <Card
                    id="one-to-one"
                    className="mt-10 w-full scroll-mt-28 border-t-4 border-t-accent bg-[#faf6ef]"
                >
                    <CardHeader>
                        <h4 className="font-serif text-2xl text-primary">
                            One-to-one French lessons
                        </h4>
                    </CardHeader>

                    <CardContent className="space-y-4 leading-relaxed">
                        <p>
                            If you’re working towards a specific goal, we’ll plan your
                            lessons around what you need to learn and where you’ll use it.
                        </p>

                        <ul className="list-disc space-y-2 pl-5">
                            <li>
                                <strong>Curriculum support.</strong> Work through a
                                syllabus, revisit tricky topics and practise for assessments.
                            </li>
                            <li>
                                <strong>French language exam preparation.</strong> Practise
                                the tasks you’ll face in a French language qualification
                                for non-native speakers.
                            </li>
                            <li>
                                <strong>French for work and business.</strong> Rehearse
                                meetings, presentations and conversations with French-speaking
                                clients or colleagues.
                            </li>
                        </ul>

                        <a
                            href="/contact"
                            className="inline-block font-semibold text-primary underline underline-offset-4"
                        >
                            Ask about one-to-one lessons
                        </a>
                    </CardContent>
                </Card>

            </div>

            <p className="mt-6">
                <strong>Unsure where to start?</strong>{" "}
                <a href="/contact" className="text-primary underline underline-offset-4">
                    Tell us what you’d like to work on.
                </a>
            </p>
        </section>
    );
}
