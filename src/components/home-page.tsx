import { useMemo, useState } from "react";
import { education, nav, papers, profile, type PaperKind } from "@/data/site";

type Filter = "all" | PaperKind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "journal", label: "Journal articles" },
  { id: "preprint", label: "Preprints" },
];

function linkPeople(text: string) {
  return text.split(/(Ruiming Wang|Charles Kemp)/g).map((part, index) => {
    const href =
      part === "Ruiming Wang" ? profile.wang : part === "Charles Kemp" ? profile.kemp : null;
    if (!href) return part;
    return (
      <a key={index} href={href} className="underline underline-offset-4 hover:text-fg">
        {part}
      </a>
    );
  });
}

export function HomePage({ assetBase = "/" }: { assetBase?: string }) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? papers : papers.filter((paper) => paper.kind === filter)),
    [filter],
  );

  return (
    <div className="site">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-bg focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="site-header">
        <div className="page-width header-inner">
          <a href="#top" className="wordmark">
            {profile.name}
          </a>
          <nav aria-label="Sections" className="section-nav">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="page-width main-content">
        <section className="hero">
          <h1 className="hero-name">{profile.name}</h1>
          <img
            className="portrait"
            src={`${assetBase}portrait.jpg`}
            alt="Weihao Lin"
            width={168}
            height={216}
          />
          <div className="hero-copy">
            <p className="hero-role">{profile.role}</p>
            <p className="hero-affiliation">
              <a href={profile.affiliationUrl}>{profile.affiliation}</a>
              <span> · {profile.location}</span>
            </p>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.scholar}>Google Scholar</a>
              <a href={profile.github}>GitHub</a>
            </div>
          </div>
        </section>

        <section id="about" className="content-section">
          <h2 className="section-heading">About</h2>
          <div className="about-copy">
            <p>
              I am a PhD candidate in the School of Psychology at South China Normal University,
              supervised by <a href={profile.wang}>Ruiming Wang</a>. I also work with{" "}
              <a href={profile.kemp}>Charles Kemp</a> (University of Melbourne) on modeling
              orthographic retrieval and lexical processing in Chinese.{" "}
              <strong>
                My research examines language processing by building simple, principled
                computational models that explain large-scale patterns in behavioral and corpus
                data.
              </strong>{" "}
              Starting from minimal components, I aim to identify the simplest computational
              mechanisms needed to account for a cognitive phenomenon. My work combines neural
              networks and pretrained language models with behavioral experiments and EEG.
            </p>
          </div>
        </section>

        <section id="education" className="content-section">
          <h2 className="section-heading">Education</h2>
          <ol className="education-list">
            {education.map((item) => (
              <li key={item.degree} className="education-row">
                <p className="date-label">{item.years}</p>
                <div>
                  <h3 className="education-title">{item.degree}</h3>
                  <p className="education-detail">{linkPeople(item.detail)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="publications" className="content-section publications-section">
          <div className="publications-header">
            <h2 className="section-heading">Publications</h2>
            <div role="group" aria-label="Filter publications" className="publication-filters">
              {filters.map((item) => {
                const selected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    aria-controls="publication-list"
                    onClick={() => setFilter(item.id)}
                    className="filter-button"
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
          <ol id="publication-list" className="publication-list">
            {visible.map((paper) => (
              <li key={paper.id} className="publication-item">
                <div className="publication-row">
                  <p className="date-label">{paper.year}</p>
                  <div className="publication-content">
                    <h3 className="publication-title">
                      {paper.href ? (
                        <a href={paper.href}>{paper.title}</a>
                      ) : (
                        paper.title
                      )}
                    </h3>
                    <p className="publication-authors">
                      {paper.authors.map((name, index) => (
                        <span key={name}>
                          {index > 0 ? ", " : null}
                          <span className={name === profile.name ? "self-name" : undefined}>
                            {name}
                          </span>
                        </span>
                      ))}
                    </p>
                    <p className="publication-venue">
                      <span>{paper.venue}</span>
                      {paper.note ? <span> · {paper.note}</span> : null}
                      <span> · {paper.citation}</span>
                      {paper.href ? (
                        <a href={paper.href} className="paper-link">
                          {paper.hrefLabel}
                        </a>
                      ) : null}
                      {paper.materials?.map((item) => (
                        <a key={item.label} href={item.href} className="paper-link">
                          {item.label}
                        </a>
                      ))}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
