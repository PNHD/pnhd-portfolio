import Link from "next/link";
import type { Metadata } from "next";
import { WorkGallery } from "@/components/work-gallery";
import { independentProjects } from "@/data/independent-projects";
import { photographyPreviewEnabled, photographyProject } from "@/data/photography-preview";
import { refreshedSiteConfig } from "@/data/portfolio-refresh";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies plus a curated archive of visual work across digital design, product UI, motion, 3D, illustration and icon systems.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  const projects = photographyPreviewEnabled ? [...independentProjects, photographyProject] : independentProjects;

  return (
    <div className="archive wrap case">
      <Link className="case-back" href="/#work">
        ← Back home
      </Link>

      <div className="arch-head reveal">
        <div className="kicker">Full Work Archive</div>
        <h1 className="case-title dsp">
          Products, interfaces and visual craft across formats.
        </h1>
        <p className="case-blurb">
          Case studies first, then a curated archive of web, product UI, motion, 3D,
          illustration and icon work. The complete set lives on Dribbble.
        </p>
      </div>

      <section className="archive-projects" aria-labelledby="archive-products-title">
        <div className="archive-section-head reveal">
          <div>
            <div className="work-cat mono">Case Studies</div>
            <h2 id="archive-products-title" className="dsp">
              Problem framing, systems and execution.
            </h2>
          </div>
        </div>
        <div className="project-grid compact-project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-visual project-visual-${index + 1} project-visual-thumb`}>
                <img
                  className="project-thumb-img"
                  src={project.thumbnail}
                  alt={project.thumbnailAlt}
                  loading="lazy"
                />
                <div className="project-visual-top mono">
                  <span>Independent / 0{index + 1}</span>
                  <span>2026</span>
                </div>
                <div className="project-visual-center">
                  <span className="project-mark" aria-hidden="true" />
                  <strong className="dsp">{project.accent}</strong>
                </div>
                <div className="project-visual-lines" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="project-body">
                <div className="project-eyebrow mono">{project.eyebrow}</div>
                <h3 className="dsp">{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-links">
                  {project.caseHref ? (
                    <Link
                      href={project.caseHref}
                      data-analytics-event="work_opened"
                      data-analytics-placement="work_archive_projects"
                      data-analytics-section-context="work"
                      data-project-slug={project.caseHref.replace("/projects/", "")}
                      data-project-name={project.title}
                    >
                      View case study →
                    </Link>
                  ) : null}
                  {project.liveHref ? (
                    <a href={project.liveHref} target="_blank" rel="noopener noreferrer">
                      {project.title === "Thiên Kim"
                        ? "View TikTok ↗"
                        : project.title === "Nexus UI Kit"
                          ? "Open live project ↗"
                          : "Open live product ↗"}
                    </a>
                  ) : null}
                  {project.repoHref ? (
                    <a href={project.repoHref} target="_blank" rel="noopener noreferrer">
                      GitHub ↗
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="archive-projects" aria-labelledby="soft-systems-title">
        <div className="archive-section-head reveal">
          <div>
            <div className="work-cat mono">Illustration System</div>
            <h2 id="soft-systems-title" className="dsp">Soft Systems — Product Illustration System</h2>
          </div>
          <p>
            A dedicated 40-scene SaaS illustration family for onboarding, empty states,
            system feedback and success moments.
          </p>
        </div>
        <Link className="project-card" href="/illustration-portfolio">
          {/* Square scenes shown whole, 4 across (2x2 on phones), instead of one cropped banner */}
          <div className="illo-strip">
            {["welcome", "setup-automation", "no-search-results", "goal-achieved"].map((name) => (
              <img
                key={name}
                src={`/illustration-portfolio/soft-systems/${name}.svg`}
                alt={`Soft Systems ${name.replace(/-/g, " ")} illustration`}
                loading="lazy"
              />
            ))}
          </div>
          <div className="project-body">
            <div className="project-eyebrow mono">Illustration / System</div>
            <h3 className="dsp">Explore the dedicated illustration portfolio →</h3>
          </div>
        </Link>
      </section>

      <section className="archive-visual" aria-labelledby="visual-archive-title">
        <div className="archive-section-head reveal">
          <div>
            <div className="work-cat mono">Visual Archive</div>
            <h2 id="visual-archive-title" className="dsp">
              Browse the full visual range by discipline.
            </h2>
          </div>
        </div>
        <WorkGallery />
        <div className="archive-source-link mono">
          <a
            href={refreshedSiteConfig.links.dribbble}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-placement="work_archive_source"
            data-analytics-section-context="work"
            data-analytics-label="Original Dribbble archive"
          >
            Original Dribbble archive ↗
          </a>
        </div>
      </section>
    </div>
  );
}
