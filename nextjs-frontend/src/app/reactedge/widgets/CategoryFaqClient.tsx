"use client";

import { Widget } from "@reactedge/categoryfaq";
import contract from "@/app/reactedge/frenchtutor/contracts/categoryfaq/default.json";
import WidgetHost from "@/app/reactedge/WidgetHost";

type Question = { question: string; answer: string };

export default function CategoryFaqClient({ questions }: { questions: Question[] }) {
  // WidgetComponent in 0.0.3 drops bootstrap, so render the same native disclosures here.
  return (
    <WidgetHost
      widget={Widget}
      options={{ contract, bootstrap: questions }}
      readySelector=".categoryfaq__list"
    >
      <CategoryFaqSSR questions={questions} />
    </WidgetHost>
  );
}

// A shared adapter could own this preview once the package exposes its
// bootstrap-aware render function. Keep package class names inside this boundary.
function CategoryFaqSSR({ questions }: { questions: Question[] }) {
  return (
    <div className="reactedge-categoryfaq">
      <section className="categoryfaq">
        <ul className="categoryfaq__list">
          {questions.map(({ question, answer }) => (
            <li key={question} className="categoryfaq__item">
              <details>
                <summary>{question}</summary>
                <p className="categoryfaq__answer">{answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
