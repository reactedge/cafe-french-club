"use client";

import { Widget } from "@reactedge/puzzleoftheday";
import { WidgetComponent } from "@reactedge/puzzleoftheday/ssr";
import contract from "../contracts/puzzleoftheday/default.json";
import { widgetApiUrl } from "../runtime";
import WidgetHost from "../WidgetHost";

function mountPuzzle({ container }: { container: HTMLDivElement }) {
  const runtime = { integrations: { puzzleofthedayApi: { baseUrl: widgetApiUrl() } } };
  Widget({ container, contract, bootstrap: {}, runtime });
}

function fitExpression(host: HTMLDivElement) {
  // The widget loads the expression asynchronously inside a hidden container.
  const observer = new MutationObserver(() => {
    const expression = host.querySelector<HTMLElement>(".idiom");
    if (!expression?.clientWidth) return;

    observer.disconnect();
    expression.style.whiteSpace = "nowrap";
    const text = document.createRange();
    text.selectNodeContents(expression);
    const width = text.getBoundingClientRect().width;
    expression.style.whiteSpace = "";
    // Keep a small margin for italic letters and scale with the puzzle width.
    const size = parseFloat(getComputedStyle(expression).fontSize);
    if (width > expression.clientWidth * 0.94) {
      expression.style.fontSize = `${(94 * size) / width}cqi`;
    }
  });
  observer.observe(host, { childList: true, subtree: true, attributeFilter: ["hidden"] });
  return () => observer.disconnect();
}

export default function PuzzleOfTheDay() {
  return (
    <div ref={fitExpression} className="daily-puzzle min-w-0">
      <WidgetHost widget={mountPuzzle} options={{}} readySelector=".choices, .failure">
        <WidgetComponent contract={contract} />
      </WidgetHost>
      <noscript>Enable JavaScript to play the daily puzzle.</noscript>
    </div>
  );
}
