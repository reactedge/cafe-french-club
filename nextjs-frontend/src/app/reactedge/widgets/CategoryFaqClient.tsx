"use client";

import { WidgetComponent as CategoryFaqSSR } from "@reactedge/categoryfaq/ssr";
import type { FaqItem } from "@reactedge/categoryfaq/ssr";
import { Widget } from "@reactedge/categoryfaq";
import contract from "../contracts/categoryfaq/default.json";
import WidgetHost from "@/app/reactedge/WidgetHost";

export default function CategoryFaqClient({ questions }: { questions: FaqItem[] }) {
  return (
    <WidgetHost
      widget={Widget}
      options={{ contract, bootstrap: questions }}
      readySelector=".categoryfaq__list"
    >
      <CategoryFaqSSR contract={contract} bootstrap={questions} />
    </WidgetHost>
  );
}
