"use client";

import { Widget } from "@reactedge/vocabularytrainer";
import random from "@/app/reactedge/frenchtutor/contracts/vocabularytrainer/random.json";
import beginner from "@/app/reactedge/frenchtutor/contracts/vocabularytrainer/beginner.json";
import intermediate from "@/app/reactedge/frenchtutor/contracts/vocabularytrainer/intermediate.json";
import advanced from "@/app/reactedge/frenchtutor/contracts/vocabularytrainer/advanced.json";
import WidgetHost from "@/app/reactedge/WidgetHost";

const contracts = { random, beginner, intermediate, advanced };
const practice = {
  beginner: { label: "Beginner", english: "hello", french: "bonjour" },
  intermediate: { label: "Intermediate", english: "at first", french: "au début" },
  advanced: { label: "Advanced", english: "so long as", french: "du moment que" },
};

type Level = keyof typeof contracts;

function VocabularyTrainerSSR({ level }: { level: Level }) {
  const contract = contracts[level];
  return (
    <section className="reactedge-vocabularytrainer vocabularytrainer space-y-4 rounded-xl border p-6 text-center">
      {level === "random" ? (
        <>
          <h2>{random.data.title}</h2>
          <p>{random.data.description}</p>
          <h3>Choose your level</h3>
          <ul className="flex flex-wrap justify-center gap-3">
            {Object.entries(practice).map(([id, { label }]) => (
              <li key={id}><a className="underline" href={`/lessons#${id}`}>{label}</a></li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h3>{practice[level].label} vocabulary</h3>
          <p>{contract.game.cardsPerGame} cards · {contract.game.revealAfterSeconds} seconds per card</p>
          <details>
            <summary className="cursor-pointer">How do you say “{practice[level].english}” in French?</summary>
            <p lang="fr">{practice[level].french}</p>
          </details>
        </>
      )}
    </section>
  );
}

export default function VocabularyTrainer({ level = "random" }: { level?: Level }) {
  const baseUrl = process.env.NEXT_PUBLIC_VOCABULARY_URL;
  const contract = contracts[level];
  if (!baseUrl) return <VocabularyTrainerSSR level={level} />;

  return (
    <WidgetHost
      key={level}
      readySelector=".vocabularytrainer"
      mount={(container) => Widget({
        container,
        contract,
        runtime: { integrations: { vocabularytrainerApi: { baseUrl } } },
      })}
    >
      <VocabularyTrainerSSR level={level} />
    </WidgetHost>
  );
}
