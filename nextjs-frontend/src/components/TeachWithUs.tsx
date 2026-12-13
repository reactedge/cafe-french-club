import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { ContactUs } from "@reactedge/nextjs-adapter/components";

export default function TeachWithUs() {
    return (
        <section
            aria-labelledby="teach-title"
            className="bg-background text-foreground scroll-reveal"
        >
            <Card className="mx-auto max-w-6xl border-0 bg-transparent py-12 shadow-none ring-0 md:py-16">
                <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-12">
                    <div className="min-w-0 space-y-4">
                        <CardHeader>
                            <h1
                                id="teach-title"
                                className="font-serif text-4xl text-primary md:text-5xl"
                            >
                                Teach French with us
                            </h1>
                        </CardHeader>

                        <CardContent className="space-y-4 text-lg leading-relaxed">
                            <p>
                                At Café French Club, we help people feel more
                                comfortable speaking French. A lesson might start
                                with a story, a game or a conversation about
                                something the learner cares about.
                            </p>

                            <p>
                                We’d love to hear from French tutors who enjoy
                                making lessons interactive and adapting them to
                                each learner. You might like working with beginners
                                in small groups or helping someone one-to-one with
                                French for work, an exam or a trip.
                            </p>

                            <p>
                                Whether you’d like to teach online, in person or
                                both, tell us where you’re based, who you enjoy
                                teaching and how you like to run a lesson.
                            </p>
                        </CardContent>
                    </div>

                    <div className="min-w-0 px-4 lg:pl-0">
                        <Card className="contact-form-card w-full max-w-[500px] border-t-4 border-t-accent bg-white">
                            <CardContent>
                                <ContactUs widgetInstance="become_tutor" />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </Card>
        </section>
    );
}