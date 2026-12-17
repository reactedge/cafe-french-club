"use client";

import { VocabularyTrainerSSR } from "../ssr";
import { Widget } from "@reactedge/vocabularytrainer";
import random from "@/app/reactedge/frenchtutor/contracts/vocabularytrainer/random.json";
import beginner from "@/app/reactedge/frenchtutor/contracts/vocabularytrainer/beginner.json";
import intermediate from "@/app/reactedge/frenchtutor/contracts/vocabularytrainer/intermediate.json";
import advanced from "@/app/reactedge/frenchtutor/contracts/vocabularytrainer/advanced.json";
import { vocabularyRuntime } from "../runtime";
import WidgetHost from "@/app/reactedge/WidgetHost";

const practice = {
  beginner: { label: "Beginner", english: "hello", french: "bonjour" },
  intermediate: { label: "Intermediate", english: "at first", french: "au début" },
  advanced: { label: "Advanced", english: "so long as", french: "du moment que" },
};

const levels = Object.entries(practice).map(([id, { label }]) => ({
  label, href: `/lessons#${id}`,
}));

const contracts = { random, beginner, intermediate, advanced };
type Level = keyof typeof contracts;

export default function VocabularyTrainer({ level = "random" }: { level?: Level }) {
  const contract = contracts[level];
  const preview = level === "random"
    ? <VocabularyTrainerSSR level={level} data={random.data} levels={levels} />
    : <VocabularyTrainerSSR level={level} game={contract.game} example={practice[level]} />;
  if (!vocabularyRuntime) return preview;

  return (
    <WidgetHost
      key={level}
      readySelector=".vocabularytrainer"
      widget={Widget}
      options={{ contract, runtime: vocabularyRuntime }}
    >
      {preview}
    </WidgetHost>
  );
}
