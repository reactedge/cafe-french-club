// CategoryFAQ 0.0.3 drops bootstrap in WidgetComponent. Keep its markup here
// until the package provides a preview that accepts the page's questions.
type Question = { question: string; answer: string };

export default function CategoryFaqSSR({ questions }: { questions: Question[] }) {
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
