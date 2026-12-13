import { createWidget } from "@reactedge/browser-widget";
import "./widget-sellerfinder@0.0.1.iife.js";

export const Widget = createWidget("sellerfinder", `
  .sellerSearchForm { flex-wrap: wrap; }
  .sellerSearchForm__input { flex: 1 1 8rem; min-width: 0; }
  .sellerResults { grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
`);
