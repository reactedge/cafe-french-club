import Image from "next/image";
import { Headphones } from "lucide-react";
import FlipCard from "./IntentListener/FlipCard";
import { CardContent, CardHeader } from "@/components/ui/card";

export default function IntentListener() {
  return (
    <FlipCard>
      <CardHeader className="space-y-3">
        <p className="section-eyebrow flex items-center gap-2">
          <Headphones aria-hidden="true" className="size-5" />
          Active listening
        </p>
        <h2 id="intent-listener-title" className="font-serif text-4xl text-primary md:text-5xl">
          Intent Listener
        </h2>
      </CardHeader>
      <CardContent className="space-y-5 leading-relaxed">
        <p className="text-lg leading-relaxed">
          A friend says <span lang="fr" className="italic">« Ça va. »</span> Do they sound fine, or are they hoping you’ll ask again?
        </p>
        <p>
          Read a short story in French and ask yourself what’s troubling the speaker.
          On a second reading, which details change your first impression?
        </p>
        <p>
          You can take that habit into any conversation. When you let go of trying to catch every word,
          it’s easier to relax, hear what someone means and enjoy speaking French.
        </p>
      </CardContent>
      <div className="relative mx-4 aspect-2/1 lg:aspect-auto lg:flex-1">
        <Image src="/intent-listener.webp" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
      </div>
    </FlipCard>
  );
}
