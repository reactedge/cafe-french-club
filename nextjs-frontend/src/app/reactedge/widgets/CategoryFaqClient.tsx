"use client";

import { CategoryFaqSSR } from "../ssr";
import type { ComponentProps } from "react";
import { Widget } from "@reactedge/categoryfaq";
import contract from "@/app/reactedge/frenchtutor/contracts/categoryfaq/default.json";
import WidgetHost from "@/app/reactedge/WidgetHost";

export default function CategoryFaqClient({ questions }: ComponentProps<typeof CategoryFaqSSR>) {
  return (
    <WidgetHost
      widget={Widget}
      options={{ contract, bootstrap: questions }}
      readySelector=".categoryfaq__list"
    >
      <CategoryFaqSSR questions={questions} />
    </WidgetHost>
  );
}
