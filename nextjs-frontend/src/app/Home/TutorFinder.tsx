import { MapPin } from "lucide-react";
import SellerFinder from "@/app/reactedge/widgets/SellerFinder";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function TutorFinder() {
  return (
    <section aria-labelledby="tutor-finder-title">
      <Card>
        <CardHeader className="flex items-center justify-center gap-3">
          <MapPin className="size-8 shrink-0 text-accent" aria-hidden="true" />
          <h2 id="tutor-finder-title" className="text-2xl font-semibold">
            Find a French tutor near you
          </h2>
        </CardHeader>
        <CardContent className="max-h-[36rem] overflow-y-auto">
          <SellerFinder />
        </CardContent>
      </Card>
    </section>
  );
}
