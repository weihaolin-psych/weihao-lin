import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  education,
  nav,
  papers,
  profile,
  type PaperKind,
} from "@/data/site";

export const Route = createFileRoute("/")({ component: Home });

type Filter = "all" | PaperKind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "journal", label: "Journal articles" },
  { id: "preprint", label: "Preprints" },
];

function linkPeople(text: string) {
  return text.split(/(Ruiming Wang|Charles Kemp)/g).map((part, index) => {
    const href = part === "Ruiming Wang" ? profile.wang : part === "Charles Kemp" ? profile.kemp : null;
    if (!href) return part;
    return (
      <a key={index} href={href} className="underline underline-offset-4 hover:text-fg">
        {part}
      </a>
    );
  });
}

function Portrait() {
  return (
    <div
      className="flex h-48 w-36 shrink-0 items-end border border-line p-2 sm:h-auto sm:w-44 sm:self-stretch"
      aria-label="Photograph"
    >
      <span className="text-xs text-faint">Photo</span>
    </div>
  );
}

function Home() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? papers : papers.filter((paper) => paper.kind === filter)),
    [filter],
  );

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-bg focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 bg-bg">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <a href="#top" className="text-base font-semibold">
            {profile.name}
          </a>
          <nav aria-label="Sections" className="flex gap-5 overflow-x-auto text-sm text-muted">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="shrink-0 py-2 hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <section className="flex flex-col gap-8 pt-12 sm:flex-row sm:items-stretch sm:pt-16">
          <Portrait />
          <div>
            <h1 className="text-5xl leading-none font-semibold tracking-tight">
              {profile.name}
            </h1>
            <p className="mt-6 text-lg">{profile.role}</p>
            <p className="mt-1 text-lg text-muted">
              <a href={profile.affiliationUrl} className="hover:text-fg">
                {profile.affiliation}
              </a>
              <span> · {profile.location}</span>
            </p>
            <p className="mt-6 text-sm font-semibold">Open to postdoctoral positions.</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={`mailto:${profile.email}`} className="py-2 hover:underline">
                {profile.email}
              </a>
              <a href={profile.scholar} className="py-2 text-muted hover:text-fg hover:underline">
                Google Scholar
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-24 pt-12">
          <h2 className="text-3xl font-bold tracking-tight">About</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            <p>
              I am a PhD candidate in the School of Psychology at South China Normal University,
              supervised by{" "}
              <a href={profile.wang} className="underline underline-offset-4 hover:text-fg">
                Ruiming Wang
              </a>
              . I also work with{" "}
              <a href={profile.kemp} className="underline underline-offset-4 hover:text-fg">
                Charles Kemp
              </a>{" "}
              on computational models of Chinese language processing.
            </p>
            <p>
              My research focuses on Chinese language processing across listening, speaking, reading,
              and writing. I am particularly interested in how learning and experience shape the
              representations and processes that support language use. My approach combines
              computational modeling, especially neural networks, with behavioral experiments and EEG.
            </p>
          </div>
        </section>

        <section id="education" className="scroll-mt-24 pt-12">
          <h2 className="text-3xl font-bold tracking-tight">Education</h2>
          <ol className="mt-8 space-y-8">
            {education.map((item) => (
              <li key={item.degree} className="flex flex-col gap-1 sm:flex-row sm:gap-8">
                <p className="w-36 shrink-0 text-muted">{item.years}</p>
                <div>
                  <h3 className="text-lg font-semibold">{item.degree}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{linkPeople(item.detail)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="publications" className="scroll-mt-24 pt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-bold tracking-tight">Publications</h2>
            <div role="tablist" aria-label="Filter publications" className="flex flex-wrap gap-4">
              {filters.map((item) => {
                const selected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(item.id)}
                    className={
                      selected
                        ? "min-h-11 text-sm font-semibold text-fg"
                        : "min-h-11 text-sm text-faint hover:text-fg"
                    }
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
          <ol className="mt-8 space-y-10">
            {visible.map((paper) => (
              <li key={paper.id}>
                <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
                  <p className="w-16 shrink-0 text-muted">{paper.year}</p>
                  <div>
                    <h3 className="text-xl font-semibold leading-snug">{paper.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed">
                      {paper.authors.map((name, index) => (
                        <span key={name}>
                          {index > 0 ? ", " : null}
                          <span className={name === profile.name ? "font-semibold text-fg" : "text-muted"}>
                            {name}
                          </span>
                        </span>
                      ))}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      <span className="italic">{paper.venue}</span>
                      {paper.note ? <span className="text-faint"> · {paper.note}</span> : null}
                      <span> {paper.citation}</span>
                    </p>
                    <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                      {paper.firstAuthor ? (
                        <span className="text-fg">First author</span>
                      ) : (
                        <span className="text-faint">Co-author</span>
                      )}
                      {paper.href ? (
                        <a href={paper.href} className="underline underline-offset-4 hover:text-fg">
                          {paper.hrefLabel}
                        </a>
                      ) : null}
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
