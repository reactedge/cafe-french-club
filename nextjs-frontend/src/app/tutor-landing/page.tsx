import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import Main from "@/components/common/Main";
import SiteHeader from "@/components/common/SiteHeader";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Tutor finder preview",
  description:
    "Try the Café French Club tutor finder with fictional profiles while we welcome our first tutors.",
  alternates: { canonical: "/tutor-landing" },
};

export default function TutorLandingPage() {
  return (
    <>
      <SiteHeader />
      <Main>
        <main className="mx-auto max-w-3xl space-y-4 py-12 md:py-16">
          <CardHeader className="gap-3">
            <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-accent">
              <MapPin aria-hidden="true" className="size-5" />
              Tutor finder preview
            </p>
            <h1 className="font-serif text-4xl text-primary md:text-5xl">
              All profiles in this preview are fictional
            </h1>
          </CardHeader>
          <CardContent className="space-y-4 text-lg leading-relaxed">
            <p>
              We’re launching Café French Club and expect our first tutors to join
              soon. In the meantime, we’ve created sample profiles so you can try
              the tutor finder and see how it works.
            </p>
            <p>
              The tutor, translator and business listings all use sample data.
              Names, locations and ratings are examples. You can explore the listings, but you can’t contact the
              people listed or book lessons with them.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/#tutor-finder-title">Back to the tutor finder</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/lessons">Explore our French lessons</Link>
              </Button>
            </div>
            <p className="border-t pt-6">
              Teach French?{" "}
              <Link className="font-medium underline underline-offset-4" href="/teach-with-us">
                Tell us about your teaching
              </Link>{" "}
              if you’d like to join Café French Club.
            </p>
          </CardContent>
        </main>
      </Main>
    </>
  );
}
