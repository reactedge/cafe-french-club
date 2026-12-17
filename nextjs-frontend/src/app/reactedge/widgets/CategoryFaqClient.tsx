"use client";

import { CategoryFaqSSR } from "../ssr";
import { Widget } from "@reactedge/categoryfaq";
import contract from "@/app/reactedge/frenchtutor/contracts/categoryfaq/default.json";
import WidgetHost from "@/app/reactedge/WidgetHost";

export default function CategoryFaqClient({ questions }: { questions: { question: string; answer: string }[] }) {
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
