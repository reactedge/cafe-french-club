import { applyWidgetStyles } from "@reactedge/nextjs-adapter/client";
import * as React from "react";
import * as JSXRuntime from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
import * as ReactDOMClient from "react-dom/client";

// The browser bundles read this global as soon as they are imported.
window.ReactEdgeSharedReact = { React, JSXRuntime, ReactDOM, ReactDOMClient };

export function createWidget(name, shadowCss) {
  const bundle = window[`ReactEdge_${name}`];
  return function Widget({ container, contract, bootstrap, runtime }) {
    // Browser releases mount a fresh root in place of the static preview.
    container.replaceChildren();
    bundle.mount(container, contract, bootstrap, runtime);
    if (shadowCss) applyWidgetStyles(container.shadowRoot, shadowCss);
  };
}
