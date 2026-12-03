import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card";

export default function Culture() {
    return (
        <section
            aria-labelledby="culture-title"
            className="bg-background text-foreground scroll-reveal"
        >
            <Card className="mx-auto max-w-6xl border-0 bg-transparent py-12 shadow-none ring-0 md:py-16">
                <CardHeader className="space-y-3">
                    <p className="text-sm font-medium uppercase tracking-widest text-accent">
                        French Culture
                    </p>

                    <h2
                        id="culture-title"
                        className="font-serif text-4xl text-primary md:text-5xl"
                    >
                        Beyond the baguette
                    </h2>
                </CardHeader>

                <CardContent className="space-y-4 text-lg leading-relaxed">
                    <p>
                        The British call us Frogs, we call them Rosbifs,
                        and somewhere in between there's
                        <em> ’Allo ’Allo!</em>, a shared love of
                        complaining about the weather and an endless
                        debate about what makes a good cheese.
                    </p>

                    <p>
                        Through humour, anecdotes, traditions and
                        everyday expressions, we'll explore what makes
                        the French and British so wonderfully different
                        — and perhaps not so different after all.
                    </p>
                </CardContent>
            </Card>
        </section>
    );
}