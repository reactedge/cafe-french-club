"use client";

import { WidgetComponent as UspView } from "@reactedge/usp/ssr";
import contract from "../contracts/usp/default.json";

export default function Usp() {
  return <UspView contract={contract} />;
}
