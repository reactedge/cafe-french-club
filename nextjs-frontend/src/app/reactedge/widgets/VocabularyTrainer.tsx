"use client";

import { WidgetComponent as VocabularyTrainerSSR } from "@reactedge/vocabularytrainer/ssr";
import type { PracticeExample, PracticeLevel } from "@reactedge/vocabularytrainer/ssr";
import { Widget } from "@reactedge/vocabularytrainer";
import random from "../contracts/vocabularytrainer/random.json";
import beginner from "../contracts/vocabularytrainer/beginner.json";
import intermediate from "../contracts/vocabularytrainer/intermediate.json";
import advanced from "../contracts/vocabularytrainer/advanced.json";
import { widgetApiUrl } from "../runtime";
import WidgetHost from "@/app/reactedge/WidgetHost";

const contracts = { random, beginner, intermediate, advanced };
type Level = keyof typeof contracts;

const examples = {
  beginner: { label: "Beginner", english: "hello", french: "bonjour" },
  intermediate: { label: "Intermediate", english: "at first", french: "au début" },
  advanced: { label: "Advanced", english: "so long as", french: "du moment que" },
} satisfies Record<PracticeLevel, PracticeExample>;

const levels = Object.entries(examples).map(([id, { label }]) => ({
  label,
  href: `/lessons#${id}`,
}));

function mountVocabulary({ container, contract }: { container: HTMLDivElement; contract: typeof contracts[Level] }) {
  const runtime = { integrations: { vocabularytrainerApi: { baseUrl: widgetApiUrl() } } };
  Widget({ container, contract, runtime });
}

export default function VocabularyTrainer({ level = "random" }: { level?: Level }) {
  const contract = contracts[level];
  const preview = level === "random"
    ? <VocabularyTrainerSSR level={level} data={random.data} levels={levels} />
    : <VocabularyTrainerSSR level={level} game={contract.game} example={examples[level]} />;

  return (
    <WidgetHost
      key={level}
      readySelector=".vocabularytrainer"
      widget={mountVocabulary}
      options={{ contract }}
    >
      {preview}
    </WidgetHost>
  );
}
