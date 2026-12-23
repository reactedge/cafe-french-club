"use client";

import { Widget } from "@reactedge/puzzleoftheday";
import { WidgetComponent } from "@reactedge/puzzleoftheday/ssr";
import contract from "../contracts/puzzleoftheday/default.json";
import WidgetHost from "../WidgetHost";

function mountPuzzle({ container }: { container: HTMLDivElement }) {
  const baseUrl = process.env.NEXT_PUBLIC_PUZZLE_URL || `${window.location.origin}/api`;
  const runtime = { integrations: { puzzleofthedayApi: { baseUrl } } };
  Widget({ container, contract, bootstrap: {}, runtime });
}

export default function PuzzleOfTheDay() {
  return (
    <div className="daily-puzzle min-w-0">
      <WidgetHost widget={mountPuzzle} options={{}} readySelector=".choices, .failure">
        <WidgetComponent contract={contract} />
      </WidgetHost>
      <noscript>Enable JavaScript to play the daily puzzle.</noscript>
    </div>
  );
}
