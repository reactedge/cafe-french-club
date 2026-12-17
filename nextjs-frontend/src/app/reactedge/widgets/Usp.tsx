"use client";

import { UspView } from "../ssr";
import contract from "@/app/reactedge/frenchtutor/contracts/usp/default.json";

export default function Usp() {
  return <UspView contract={contract} />;
}
