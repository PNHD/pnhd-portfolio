import Link from "next/link";

export type CaseScreen = {
  src: string;
  alt: string;
  label: string;
  span?: "full" | "mobile";
};

export type ConceptCaseStudyProps = {
  title: string;
  kicker: string;
  summary: string;
  liveHref: string;
  screenshot: string;
  screenshotAlt: string;
  problem: string;
  role: string;
  facts: { label: string; value: string }[];
  workflow: { label: string; title: string; body: string }[];
  decisions: { title: string; body: string }[];
  demonstrates: string[];
  screens?: CaseScreen[];
  /** Native aspect ratio of the hero screenshot (width / height). Keeps the shot uncropped. */
  screenshotRatio?: number;
};

export function ConceptCaseStudy({
  title,
  kicker,
  summary,
  liveHref,
  screenshot,
  screenshotAlt,
  problem,
  role,
  facts,
  workflow,
  decisions,
  demonstrates,
  screens,
  screenshotRatio,
}: ConceptCaseStudyProps) {
  return (
    <article className="project-case wrap case">
      <Link className="case-back" href="/#projects">
        ← Back to projects
      </Link>

      <header className="project-case-hero project-case-hero-media">
        <div className="case-hero-copy">
          <div className="kicker">{kicker}</div>
          <h1 className="case-title dsp">{title}</h1>
          <p className="case-blurb">{summary}</p>
          <div className="project-case-actions">
            <a className="btn btn-accent" href={liveHref} target="_blank" rel="noopener noreferrer">
              Open live concept ↗
            </a>
          </div>
        </div>

        <figure className="case-hero-media-block">
          <div
            className="case-product-shot"
            style={
              screenshotRatio
                ? { aspectRatio: String(screenshotRatio), minHeight: 0 }
                : undefined
            }
          >
            <img
              src={screenshot}
              alt={screenshotAlt}
              style={screenshotRatio ? { minHeight: 0 } : undefined}
            />
            <div className="case-media-hud mono" aria-hidden="true">
              <span>SELF-DIRECTED CONCEPT</span>
              <span>2026</span>
            </div>
          </div>
          <figcaption>Live interactive concept built as portfolio evidence, not client work.</figcaption>
        </figure>
      </header>

      <dl className="facts" aria-label={`${title} case-study facts`}>
        {facts.map((fact) => (
          <div className="fact" key={fact.label}>
            <dt className="k">{fact.label}</dt>
            <dd className="v">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {screens && screens.length > 0 ? (
        <section className="case-detail-section" id="screens">
          <div className="case-section-split">
            <div className="case-detail-head">
              <div className="work-cat mono">Interface evidence</div>
              <h2 className="dsp">Screens captured from the live build.</h2>
            </div>
            <p className="case-section-lede">
              Direct screenshots of the deployed product — no reconstructed mockups — so density,
              states and theme variants can be judged exactly as they ship.
            </p>
          </div>
          <div className={`case-screens case-screens-compact${screens.length % 3 === 0 ? " case-screens-3up" : ""}${screens.length % 2 ? " case-screens-odd" : ""}`}>
            {screens.map((screen) => (
              <figure
                className={`case-screen${screen.span ? ` case-screen-${screen.span}` : ""}`}
                key={screen.src}
              >
                <a href={screen.src} target="_blank" rel="noopener" aria-label={`Open full size: ${screen.label}`}>
                  <img src={screen.src} alt={screen.alt} loading="lazy" />
                </a>
                <figcaption className="mono">{screen.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className="case-story-grid" id="brief">
        <div className="case-story-block">
          <div className="work-cat mono">Problem</div>
          <h2 className="dsp">A realistic product problem, not a decorative dashboard brief.</h2>
          <p>{problem}</p>
        </div>
        <div className="case-story-block">
          <div className="work-cat mono">My role</div>
          <h2 className="dsp">Product framing, interface design and working prototype.</h2>
          <p>{role}</p>
        </div>
      </section>

      <details className="case-detail-section case-fold" id="workflow">
        <summary>
          <div className="work-cat mono">Core workflow · {workflow.length} steps</div>
          <h2 className="dsp">The interface is organized around decisions and state changes.</h2>
        </summary>
        <div className="case-production-rail">
          {workflow.map((step, index) => (
            <div className="case-production-step" key={step.title}>
              <span className="mono">{String(index + 1).padStart(2, "0")} / {step.label}</span>
              <b>{step.title}</b>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </details>

      <section className="case-detail-section" id="decisions">
        <div className="case-section-split">
          <div className="case-detail-head">
            <div className="work-cat mono">Design decisions</div>
            <h2 className="dsp">System choices are tied to operational use.</h2>
          </div>
          <p className="case-section-lede">
            The goal is not to claim invented conversion or efficiency gains. The case shows the reasoning and interaction model that can be evaluated directly in the live prototype.
          </p>
        </div>
        <div className="case-production-rail">
          {decisions.map((decision, index) => (
            <div className="case-production-step" key={decision.title}>
              <span className="mono">{String(index + 1).padStart(2, "0")} / DECISION</span>
              <b>{decision.title}</b>
              <p>{decision.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="case-detail-section case-result-section" id="result">
        <div>
          <div className="work-cat mono">What this demonstrates</div>
          <h2 className="dsp">Client-relevant product thinking without pretending this was paid work.</h2>
        </div>
        <div className="case-proof-list">
          {demonstrates.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <div className="case-next case-next-split">
        <Link className="view-all" href="/work">
          ← Full work archive
        </Link>
        <Link className="view-all" href="/#projects">
          More product concepts →
        </Link>
      </div>
    </article>
  );
}
