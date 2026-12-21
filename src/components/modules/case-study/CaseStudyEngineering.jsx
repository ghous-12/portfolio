export function CaseStudyEngineering({ engineering }) {
  const previewTopics = engineering.topics.slice(0, 3);
  const moreTopics = engineering.topics.slice(3);

  return (
    <section className="case-block" id="engineering">
      <p className="eyebrow">{engineering.kicker}</p>
      <h2>{engineering.title}</h2>

      {previewTopics.map((topic) => (
        <article className="case-topic" key={topic.title}>
          <h3>{topic.title}</h3>
          {topic.paragraphs?.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
          {topic.highlightLabel ? (
            <p>
              <strong>{topic.highlightLabel}</strong>
              {topic.highlightText}
            </p>
          ) : null}
          {topic.formula ? (
            <p className="case-topic__formula">
              <strong>{topic.formula}</strong>
            </p>
          ) : null}
          {topic.closing ? <p>{topic.closing}</p> : null}
          {topic.closingParagraphs?.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </article>
      ))}

      {moreTopics.length ? (
        <details className="case-engineering-more">
          <summary>
            {moreTopics.length === 1
              ? "1 more engineering deep dive"
              : `${moreTopics.length} more engineering deep dives`}
          </summary>
          {moreTopics.map((topic) => (
            <article className="case-topic" key={topic.title}>
              <h3>{topic.title}</h3>
              {topic.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
              {topic.highlightLabel ? (
                <p>
                  <strong>{topic.highlightLabel}</strong>
                  {topic.highlightText}
                </p>
              ) : null}
              {topic.formula ? (
                <p className="case-topic__formula">
                  <strong>{topic.formula}</strong>
                </p>
              ) : null}
              {topic.closing ? <p>{topic.closing}</p> : null}
              {topic.closingParagraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </article>
          ))}
        </details>
      ) : null}
    </section>
  );
}
