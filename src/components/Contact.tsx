import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export default function Contact() {
    return (
        <section
            aria-labelledby="contact-title"
            className="bg-background text-foreground scroll-reveal"
        >
            <Card className="mx-auto max-w-6xl border-0 bg-transparent py-12 shadow-none ring-0 md:py-16">
                <CardHeader className="space-y-3">
                    <p className="text-sm font-medium uppercase tracking-widest text-accent">
                        Contact
                    </p>

                    <h1
                        id="contact-title"
                        className="font-serif text-4xl text-primary md:text-5xl"
                    >
                        It all starts with Bonjour!
                    </h1>
                </CardHeader>

                <CardContent className="space-y-4 text-lg leading-relaxed">
                    <p>
                        Whether your French is a little rusty or
                        your vocabulary begins and ends with
                        bonjour and croissant, I would love to
                        hear from you.
                    </p>

                    <p>
                        Based around Poole, I offer individual
                        lessons and small group sessions. Get in
                        touch to discuss your interests, availability
                        and how we could learn French together.
                    </p>

                    <Button
                        asChild
                        size="lg"
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                        <a
                            href="https://www.facebook.com/herve.tribouilloy"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <MessageCircle className="size-5" />
                            Say bonjour on Facebook
                        </a>
                    </Button>
                </CardContent>
            </Card>
        </section>
    );
}