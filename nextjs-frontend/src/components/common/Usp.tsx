"use client";

import { WidgetComponent } from "@reactedge/usp";
import contract from "../../../../reactedge/frenchtutor/contracts/usp/default.json";

export default function Usp() {
    return <WidgetComponent contract={contract} />;
}
