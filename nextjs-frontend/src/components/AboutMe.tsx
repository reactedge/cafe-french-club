import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card";
import Image from "next/image";

export default function AboutMe() {
    return (
        <section
            aria-labelledby="about-me-title"
            className="bg-background text-foreground about-me"
        >
            <Card
                className="mx-auto max-w-6xl border-0
                           bg-transparent py-12 shadow-none
                           text-inherit md:py-16"
            >
                <CardContent
                    className="grid items-center gap-10
                               md:grid-cols-[1fr_2fr]"
                >
                    <Image
                        src="/frenchtutor-800.webp"
                        alt="Your French Together tutor"
                        width={800}
                        height={800}
                        sizes="(max-width: 767px) 384px, 200px"
                        className="h-auto w-full max-w-sm rounded-xl"
                    />

                    <div className="space-y-5">
                        <CardHeader className="space-y-3 p-0">
                            <p className="text-sm font-medium
                                          uppercase tracking-widest
                                          text-accent">
                                Meet your native French tutor
                            </p>

                            <h2
                                id="about-me-title"
                                className="font-serif text-4xl
                                           text-primary md:text-5xl"
                            >
                                Bonjour!
                            </h2>
                        </CardHeader>

                        <p className="text-lg leading-relaxed">
                            I'm a native French speaker and have
                            lived abroad for over 27 years.
                        </p>

                        <p className="leading-relaxed">
                            I enjoy sharing my language, culture
                            and the little differences between
                            French and British everyday life.
                        </p>

                        <p className="leading-relaxed">
                            With French Together, I want to create
                            opportunities for people to meet,
                            practise French and enjoy learning
                            together.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </section>
    );
}