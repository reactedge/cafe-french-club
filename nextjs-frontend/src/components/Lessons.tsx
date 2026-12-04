import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card";

export default function Lessons() {
    return (
        <section
            aria-labelledby="lessons-title"
            className="bg-background text-foreground scroll-reveal"
        >
            <Card className="mx-auto max-w-6xl border-0 bg-transparent py-12 shadow-none ring-0 md:py-16">
                <CardHeader className="space-y-3">
                    <p className="text-sm font-medium uppercase tracking-widest text-accent">
                        French Lessons
                    </p>

                    <h2
                        id="lessons-title"
                        className="font-serif text-4xl text-primary md:text-5xl"
                    >
                        Less textbook, more conversation
                    </h2>
                </CardHeader>

                <CardContent className="space-y-4 text-lg leading-relaxed">
                    <p>
                        Imagine ordering a coffee in Paris, solving a
                        puzzle in French or trying to explain the rules
                        of cricket to a Frenchman.
                    </p>

                    <p>
                        Through games, stories, everyday conversations
                        and pronunciation exercises, we explore the
                        French language in a relaxed and interactive
                        environment, where making mistakes is part
                        of the experience.
                    </p>
                </CardContent>
            </Card>
        </section>
    );
}