import { ReactEdgeWidget } from "@reactedge/nextjs-adapter/components";
import Link from "next/link";
import { Gift, MapPin, Sparkles } from "lucide-react";

import {
    Card,
    CardHeader,
    CardContent,
    CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

type Voucher = {
    price: number;
    sessions: number;
};

const individualVouchers: Voucher[] = [
    { price: 20, sessions: 1 },
    { price: 35, sessions: 2 },
    { price: 50, sessions: 3 },
];

const groupVouchers: Voucher[] = [
    { price: 5, sessions: 1 },
    { price: 30, sessions: 7 },
    { price: 50, sessions: 12 },
];

function VoucherOptions({
    title,
    vouchers,
    sessionPrice,
    colour,
}: {
    title: string;
    vouchers: Voucher[];
    sessionPrice: number;
    colour: string;
}) {
    return (
        <div className="space-y-3 voucher-options">
            <h4 className="text-lg font-semibold">
                {title}
            </h4>

            <ul className="grid grid-cols-3 gap-2">
                {vouchers.map(({ price, sessions }) => {
                    const saving = sessions * sessionPrice - price;

                    return (
                        <li
                            key={sessions}
                            className="rounded-lg border px-1 py-3 text-center"
                        >
                            <p className={`text-2xl font-semibold ${colour}`}>
                                £{price}
                            </p>

                            <p className="text-sm">
                                {sessions}{" "}
                                {sessions === 1 ? "session" : "sessions"}
                            </p>

                            {saving > 0 && (
                                <p className="text-xs text-muted-foreground">
                                    Save £{saving}
                                </p>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default function SeasonalOffers() {
    return (
        <section
            aria-labelledby="seasonal-offers-title"
            className="space-y-6 seasonal-offers"
        >
            <header className="space-y-3 text-center">
                <h2
                    id="seasonal-offers-title"
                    className="text-3xl font-semibold"
                >
                    A season of new beginnings
                </h2>

                <p className="text-muted-foreground">
                    Give the gift of French this Christmas or
                    make learning French your New Year’s resolution.
                </p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                <article aria-labelledby="christmas-offer-title">
                    <Card className="h-full">
                        <CardHeader>
                            <Gift
                                className="size-8 text-accent"
                                aria-hidden="true"
                            />

                            <p className="text-sm font-medium uppercase tracking-widest text-accent">
                                Christmas Gift Vouchers
                            </p>

                            <h3
                                id="christmas-offer-title"
                                className="text-2xl font-semibold"
                            >
                                Give the gift of French
                            </h3>

                            <p>
                                Surprise someone this Christmas
                                with a new experience and a little
                                <span lang="fr"> joie de vivre</span>.
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-6">
                            <VoucherOptions
                                title="Individual lessons"
                                vouchers={individualVouchers}
                                sessionPrice={20}
                                colour="text-primary"
                            />

                            <VoucherOptions
                                title="Small group lessons"
                                vouchers={groupVouchers}
                                sessionPrice={5}
                                colour="text-accent"
                            />
                        </CardContent>

                        <CardFooter className="mt-auto">
                            <Button
                                asChild
                                className="w-full bg-accent
                                           text-accent-foreground
                                           hover:bg-accent/90"
                            >
                                <Link href="/contact">
                                    Enquire about gift vouchers
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </article>

                <article aria-labelledby="new-year-offer-title">
                    <Card className="h-full">
                        <CardHeader>
                            <Sparkles
                                className="size-8 text-primary"
                                aria-hidden="true"
                            />

                            <p className="text-sm font-medium uppercase tracking-widest text-primary">
                                Your 2027 Resolution
                            </p>

                            <h3
                                id="new-year-offer-title"
                                className="text-2xl font-semibold"
                            >
                                Make 2027 your French year
                            </h3>

                            <p>
                                New year. New language. New connections.
                                Make learning French part of your life.
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-6">
                            <VoucherOptions
                                title="Individual lesson packages"
                                vouchers={individualVouchers}
                                sessionPrice={20}
                                colour="text-primary"
                            />

                            <VoucherOptions
                                title="Small group lesson packages"
                                vouchers={groupVouchers}
                                sessionPrice={5}
                                colour="text-accent"
                            />

                            <p className="text-sm text-muted-foreground">
                                No subscription. Learn at your own pace.
                            </p>
                        </CardContent>

                        <CardFooter className="mt-auto">
                            <Button asChild className="w-full">
                                <Link href="/contact">
                                    Start your French adventure
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </article>

                <article
                    aria-labelledby="tutor-finder-title"
                    className="min-w-0 md:col-span-2 lg:col-span-1"
                >
                    <Card className="h-full">
                        <CardHeader>
                            <MapPin className="size-8 text-accent" aria-hidden="true" />
                            <p className="text-sm font-medium uppercase tracking-widest text-accent">
                                Tutor finder
                            </p>
                            <h3 id="tutor-finder-title" className="text-2xl font-semibold">
                                Find a French tutor near you
                            </h3>
                        </CardHeader>
                        <CardContent className="max-h-[36rem] overflow-y-auto">
                            <ReactEdgeWidget widgetInstance="sellerfinder" />
                        </CardContent>
                    </Card>
                </article>
            </div>
        </section>
    );
}