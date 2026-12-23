import { Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const packages = [
  { title: "Individual lessons", rate: 20, options: [[1, 20], [2, 35], [3, 50]] },
  { title: "Small group lessons", rate: 5, options: [[1, 5], [7, 30], [12, 50]] },
];

function LessonPackages() {
  return (
    <div className="grid gap-6 py-6 lg:gap-9 lg:py-10 md:grid-cols-2 lg:grid-cols-1">
      {packages.map(({ title, rate, options }) => (
        <div key={title}>
          <h3 className="mb-3 text-lg font-semibold">{title}</h3>
          <ul className="grid grid-cols-3 gap-2 text-center">
            {options.map(([sessions, price]) => (
              <li key={sessions} className="rounded-lg border bg-background py-3 lg:py-5">
                <p className="text-2xl font-semibold text-primary">£{price}</p>
                <p className="text-xs sm:text-base">{sessions} {sessions === 1 ? "session" : "sessions"}</p>
                {sessions * rate > price && <p className="text-xs text-accent">Save £{sessions * rate - price}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function NewYearOffer() {
  return (
    <section aria-labelledby="new-year-offer-title" className="mx-auto w-full max-w-5xl px-5 py-4">
      <p className="section-eyebrow flex items-center gap-2">
        <Sparkles aria-hidden="true" className="size-5" />
        Your New Year’s resolution
      </p>
      <h2 id="new-year-offer-title" className="mt-2 font-serif text-3xl md:text-4xl">
        Make 2027 your French year
      </h2>
      <LessonPackages />
      <p className="mb-4 text-center">No subscription. Learn at your own pace.</p>
      <Button asChild className="w-full">
        <Link href="/contact">Start your French adventure</Link>
      </Button>
    </section>
  );
}
