import {
    Card,
    CardHeader,
    CardContent,
    CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserRound, UsersRound } from "lucide-react";
import Link from "next/link";

export default function LessonOffers() {
    return (
        <section
            aria-labelledby="lesson-offers-title"
            className="space-y-6 lesson-offers"
        >
            <header className="space-y-3 text-center">
                <h2
                    id="lesson-offers-title"
                    className="text-3xl font-semibold"
                >
                    Find your way to learn French
                </h2>

                <p className="text-muted-foreground">
                    Two ways to practise French, share conversations
                    and explore French culture.
                </p>
            </header>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <UserRound className="size-8 text-primary" />

                        <h3 className="text-2xl font-semibold">
                            Individual lessons
                        </h3>

                        <p>
                            <strong className="text-3xl text-primary">
                                Launch Price: £20
                            </strong>{" "}
                            / hour
                        </p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <p>
                            A personal approach to practising French
                            at your own pace.
                        </p>

                        <ul className="list-disc space-y-2 pl-5">
                            <li>One-to-one conversation</li>
                            <li>Personalised activities</li>
                            <li>Pronunciation practice</li>
                        </ul>
                    </CardContent>

                    <CardFooter className="mt-auto">
                        <Button asChild className="w-full">
                            <Link href="/contact">
                                Enquire about lessons
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>

                <Card>
                    <CardHeader>
                        <UsersRound className="size-8 text-accent" />

                        <h3 className="text-2xl font-semibold">
                            Small group lessons
                        </h3>

                        <p>
                            <strong className="text-3xl text-accent">
                                Launch Price: £5
                            </strong>{" "}
                            / hour per person
                        </p>
                    </CardHeader>

                    <CardContent className="space-y-4">
                        <p>
                            A social way to explore French and
                            learn alongside others.
                        </p>

                        <ul className="list-disc space-y-2 pl-5">
                            <li>Up to five participants</li>
                            <li>Games and puzzles</li>
                            <li>Shared conversations</li>
                        </ul>
                    </CardContent>

                    <CardFooter className="mt-auto">
                        <Button
                            asChild
                            className="w-full bg-accent
                                       text-accent-foreground
                                       hover:bg-accent/90"
                        >
                            <Link href="/contact">
                                Enquire about groups
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </section>
    );
}