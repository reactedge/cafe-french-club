const practice = {
  beginner: { label: "Beginner", english: "hello", french: "bonjour" },
  intermediate: { label: "Intermediate", english: "at first", french: "au début" },
  advanced: { label: "Advanced", english: "so long as", french: "du moment que" },
};

type PreviewProps =
  | { level: "random"; data: { title: string; description: string } }
  | { level: keyof typeof practice; game: { cardsPerGame: number; revealAfterSeconds: number } };

export default function VocabularyTrainerSSR(props: PreviewProps) {
  return (
    <section className="reactedge-vocabularytrainer vocabularytrainer space-y-4 rounded-xl border p-6 text-center">
      {props.level === "random" ? (
        <>
          <h2>{props.data.title}</h2>
          <p>{props.data.description}</p>
          <h3>Choose your level</h3>
          <ul className="flex flex-wrap justify-center gap-3">
            {Object.entries(practice).map(([id, { label }]) => (
              <li key={id}><a className="underline" href={`/lessons#${id}`}>{label}</a></li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <h3>{practice[props.level].label} vocabulary</h3>
          <p>{props.game.cardsPerGame} cards · {props.game.revealAfterSeconds} seconds per card</p>
          <details>
            <summary className="cursor-pointer">How do you say “{practice[props.level].english}” in French?</summary>
            <p lang="fr">{practice[props.level].french}</p>
          </details>
        </>
      )}
    </section>
  );
}
