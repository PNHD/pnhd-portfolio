import Link from "next/link";
import { experiences } from "@/data/portfolio";
import { verifiedCapabilityGroups } from "@/data/portfolio-capabilities";
import { independentProjects, lazadaCase } from "@/data/independent-projects";
import {
  refreshedSiteConfig as siteConfig,
  workItems,
} from "@/data/portfolio-refresh";
import { dribbbleImage } from "@/lib/dribbble-image";

const MARQUEE = [
  "Campaign Visuals",
  "E-commerce Creative",
  "Social Graphics",
  "AI Image + Video",
  "Print",
  "Motion",
  "Product UI",
  "Design Systems",
];

// Soft Systems + Riso Everyday + PNHD Icons + these 3 = 6 cards: 3x2 on desktop, 2x3 on phones. Keep the total divisible by 2 and 3.
const FEATURED_HREFS = [
  "https://dribbble.com/shots/12877734-Luxrious-Fashion-Web-Design",
  "https://dribbble.com/shots/11126436-Divine-Experience-Landing-Page",
  "https://dribbble.com/shots/11430675-G-A-T-Sneaker-Shop-App-UI-Kit",
];

// The collection pages, as home cards (hero showcase + selected work).
const collections = [
  {
    href: "/illustration-portfolio",
    src: "/illustration-portfolio/soft-systems/welcome.svg",
    title: "Soft Systems — Product Illustration System",
    short: "Soft Systems",
    category: "Illustration / System",
    blurb: "40-scene SaaS onboarding, empty-state, system-feedback and success illustration family.",
    tags: ["Illustration", "Visual System", "SVG"],
  },
  {
    href: "/illustration-portfolio#riso-everyday",
    src: "/illustration-portfolio/riso/deep-focus.svg",
    title: "Riso Everyday — Animated Illustration Set",
    short: "Riso Everyday",
    category: "Illustration / Motion",
    blurb: "12 riso-print vector scenes of everyday life, each looping a small animated moment.",
    tags: ["Illustration", "Motion", "SVG"],
  },
  {
    href: "/icon-portfolio",
    src: "/icon-portfolio/covers/ecommerce-neon.svg",
    title: "PNHD Icons — Animated Icon System",
    short: "PNHD Icons",
    category: "Icons / System",
    blurb: "23 packs, 463 original icons, each in 16 styles with static SVG, animated SVG and Lottie.",
    tags: ["Icons", "Motion", "Lottie"],
  },
];

const showcase = [
  { src: lazadaCase.thumbnail, href: "/projects/lazada-12-12", title: "Lazada 12.12", category: "Campaign creative" },
  { src: "/projects/thumbs/thien-kim-collage.webp", href: "/projects/thien-kim", title: "Thiên Kim", category: "AI image + video" },
  { src: "/projects/thumbs/nexus-ui-kit.webp", href: "/projects/nexus-ui-kit", title: "Nexus UI Kit", category: "UI system" },
  { src: "/projects/thumbs/helix-crypto-ui-kit.webp", href: "/projects/helix-crypto-ui-kit", title: "Helix UI Kit", category: "Design system" },
  { src: "/illustration-portfolio/soft-systems/welcome.svg", href: "/illustration-portfolio", title: "Soft Systems", category: "Illustration system" },
  { src: "/illustration-portfolio/riso/celebrate.svg", href: "/illustration-portfolio#riso-everyday", title: "Riso Everyday", category: "Animated illustration" },
  { src: "/icon-portfolio/covers/ecommerce-neon.svg", href: "/icon-portfolio", title: "PNHD Icons", category: "Icon system" },
];

const featured = FEATURED_HREFS.flatMap((href) => {
  const item = workItems.find((work) => work.href === href);
  return item ? [item] : [];
});

const featuredProjects = [
  lazadaCase,
  ...["Thiên Kim", "Nexus UI Kit"].flatMap((title) =>
    independentProjects.filter((project) => project.title === title)
  ),
];

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <div className="hero-eyebrow mono rise r1">
            Graphic &amp; AI Creative Designer · Ho Chi Minh City
          </div>
          <h1 className="h1 dsp rise r2">
            Campaign, e-commerce and social visuals,{" "}
            <span className="em hero-em">from brief to final files</span>.
          </h1>
          <p className="hero-sub rise r3">
            I design promotional and e-commerce creative, produce AI-assisted image and video
            content, and design web and mobile UI. Designing professionally since 2016 for
            in-house teams and clients including Lazada, Shopline and S3Corp.
          </p>
          <div className="hero-role-line rise r3">
            <span>Ho Chi Minh City · On-site, hybrid or remote</span>
          </div>
          <div className="hero-cta rise r4">
            <Link className="btn btn-accent" href="/#projects">
              View selected work <span className="arr">→</span>
            </Link>
            <Link className="btn btn-ghost" href="/#contact">Let&apos;s talk</Link>
            <a
              className="btn btn-text"
              href="/cv/Dang-Pham-CV-AI-Creative.pdf"
              target="_blank"
              rel="noopener"
              data-analytics-placement="hero_cv"
              data-analytics-label="cv ai creative"
            >
              Download CV <span className="arr" aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-foot rise r5">
            <span>Open to graphic, AI creative and UI design roles</span>
            <span className="ln" />
            <span>2026</span>
          </div>
        </div>

        <div className="hero-showcase rise r3" aria-label="Selected work">
          {[0, 1].map((col) => (
            <div key={col} className={`sc-col sc-col-${col === 0 ? "a" : "b"}`}>
              <div className="sc-track" style={{ "--sc-speed": col === 0 ? "28s" : "33s" } as React.CSSProperties}>
                {[...(col === 0 ? showcase : [...showcase].reverse()), ...(col === 0 ? showcase : [...showcase].reverse())].map((item, i) => (
                  <Link
                    className="sc-card"
                    href={item.href}
                    key={`${item.src}-${i}`}
                    // ponytail: only column A's first cycle is exposed; the rest are visual loop duplicates
                    {...(col === 0 && i < showcase.length ? {} : { "aria-hidden": true, tabIndex: -1 })}
                  >
                    <div className="sc-thumb sc-thumb-real">
                      {/* ponytail: all lazy — on phones the showcase sits below the hero text, and eager images made React preload 4 images ahead of the page; LCP is the h1, not these thumbs */}
                      <img src={item.src} alt="" loading="lazy" />
                    </div>
                    <div className="sc-meta">
                      <span className="sc-name dsp">{item.title}</span>
                      <span className="sc-tag">{item.category}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="mq-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 30 }}>
              <span className="mq-item dsp">{m}</span>
              <span className="mq-sep" />
            </span>
          ))}
        </div>
      </div>

      <section className="section wrap" id="projects" data-analytics-section="projects">
        <div className="reveal section-intro-row">
          <div>
            <div className="kicker">Featured Case Studies</div>
            <h2 className="stitle dsp">E-commerce imagery, AI production and UI systems.</h2>
          </div>
          <p className="section-note">
            Client work and personal projects, each with the process, decisions and final files.
          </p>
        </div>

        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <article className="project-card reveal" key={project.title}>
              <div className={`project-visual project-visual-${index + 1} project-visual-thumb`}>
                <img
                  className="project-thumb-img"
                  src={project.thumbnail}
                  alt={project.thumbnailAlt}
                  loading="lazy"
                />
                <div className="project-visual-top mono">
                  <span>{project.label ?? `Independent / 0${index + 1}`}</span>
                  <span>{project.year ?? "2026"}</span>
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
                <div className="wtags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="wtag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {project.caseHref ? (
                    <Link
                      href={project.caseHref}
                      data-analytics-event="work_opened"
                      data-analytics-placement="home_projects"
                      data-analytics-section-context="projects"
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

      <section className="section wrap" id="experience" data-analytics-section="experience">
        <div className="reveal section-intro-row">
          <div>
            <div className="kicker">Professional Experience</div>
            <h2 className="stitle dsp">Professional design work across product, visual and digital teams.</h2>
          </div>
        </div>
        <div className="exp">
          {experiences.slice(0, 4).map((x) => (
            <div className="exp-row reveal" key={x.company + x.period}>
              <div className="exp-date mono">{x.period}</div>
              <div>
                <div className="exp-role dsp">{x.role}</div>
                <div className="exp-co mono">{x.company}</div>
                <p className="exp-desc">{x.description}</p>
              </div>
            </div>
          ))}
          <details className="exp-earlier">
            <summary className="mono">Earlier roles · {experiences.length - 4} more</summary>
            {experiences.slice(4).map((x) => (
              <div className="exp-row" key={x.company + x.period}>
                <div className="exp-date mono">{x.period}</div>
                <div>
                  <div className="exp-role dsp">{x.role}</div>
                  <div className="exp-co mono">{x.company}</div>
                  <p className="exp-desc">{x.description}</p>
                </div>
              </div>
            ))}
          </details>
        </div>
      </section>

      <section className="section wrap" id="work" data-analytics-section="work">
        <div className="reveal work-head">
          <div>
            <div className="kicker">Selected Visual Work</div>
            <h2 className="stitle dsp">Visual craft across web, interface, motion and systems.</h2>
          </div>
        </div>

        <div className="work-grid selected-work-grid">
          {collections.map((c) => (
            <Link
              key={c.href}
              className="wcard reveal work-real-card"
              href={c.href}
              data-analytics-event="work_opened"
              data-analytics-placement="home_featured"
              data-analytics-section-context="work"
              data-analytics-label={c.title}
            >
              <div className="wthumb work-real-thumb">
                <img className="work-real-img" src={c.src} alt={`${c.short} preview`} loading="lazy" />
                <span className="warrow">→</span>
              </div>
              <div className="wmeta">
                <div>
                  <div className="work-cat mono">{c.category}</div>
                  <div className="wname dsp">{c.title}</div>
                  <p className="wblurb">{c.blurb}</p>
                  <div className="wtags">
                    {c.tags.map((tag) => (
                      <span key={tag} className="wtag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {featured.map((item) => (
            <a
              key={item.href}
              className="wcard reveal work-real-card"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-placement="home_featured"
              data-analytics-section-context="work"
              data-analytics-label={item.title}
            >
              <div className="wthumb work-real-thumb">
                <img
                  className="work-real-img"
                  src={dribbbleImage(item.image, 1000)}
                  srcSet={`${dribbbleImage(item.image, 640)} 640w, ${dribbbleImage(item.image, 1000)} 1000w, ${dribbbleImage(item.image, 1400)} 1400w`}
                  sizes="(max-width: 680px) 46vw, (max-width: 1320px) 31vw, 400px"
                  alt={item.title}
                  loading="lazy"
                />
                <span className="warrow">↗</span>
              </div>
              <div className="wmeta">
                <div>
                  <div className="work-cat mono">{item.category}</div>
                  <div className="wname dsp">{item.title}</div>
                  {item.note ? <p className="wblurb">{item.note}</p> : null}
                  <div className="wtags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="wtag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="work-more">
          <Link className="view-all" href="/work">
            View full work <span>→</span>
          </Link>
        </div>
      </section>


      <section className="section wrap" id="about" data-analytics-section="about">
        <div className="reveal">
          <div className="kicker">About</div>
          <h2 className="stitle dsp">A multidisciplinary designer with a product mindset.</h2>
        </div>
        <div className="about-grid">
          <div className="about-body reveal">
            <p>
              My background spans <strong>visual, graphic and digital design</strong>,
              including e-commerce and promotional work, with UI as a strong part of
              the toolkit rather than the whole story. I&apos;ve worked across visual
              communication, product interfaces, landing pages, motion and visual
              systems.
            </p>
            <p>
              I also build independent tools, prototypes and AI content workflows when
              a problem benefits from something more functional than a static design.
              The goal is the same: make complex information and production systems{" "}
              <strong>clear, usable and visually coherent</strong>.
            </p>
          </div>
        </div>
        <div className="skills-grid" id="skills">
          {verifiedCapabilityGroups.map((group) => (
            <div className="skill-col reveal" key={group.h}>
              <h4>{group.h}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap" id="contact">
        <div className="contact reveal">
          <div className="contact-card">
            <span className="ast ast-bg" aria-hidden="true">
              <i />
            </span>
            <div className="contact-kick">Contact</div>
            <h2 className="dsp">
              Hiring for{" "}
              <span className="em">campaign, e-commerce or product</span> design?
            </h2>
            <p>
              Open to graphic, AI creative and UI design roles. Based in Ho Chi Minh City;
              open to on-site or hybrid roles in HCMC, remote, contract and selected freelance work.
            </p>
            <div className="contact-actions">
              <a
                className="btn btn-light"
                href={`mailto:${siteConfig.email}?subject=Project%20inquiry`}
                data-analytics-placement="contact_primary"
                data-analytics-section-context="contact"
                data-analytics-label="project inquiry"
                data-ph-sensitive
              >
                Discuss a project <span className="arr">↗</span>
              </a>
              <Link className="btn btn-line-d" href="/work">
                View full work
              </Link>
            </div>
            <dl className="contact-lines">
              <div>
                <dt className="mono">Email</dt>
                <dd>
                  <a href={`mailto:${siteConfig.email}`} data-analytics-placement="contact_email" data-ph-sensitive>
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono">Phone</dt>
                <dd>
                  <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} data-analytics-placement="contact_phone" data-ph-sensitive>
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="socials">
              <a className="social" href="/cv/Dang-Pham-CV-AI-Creative.pdf" target="_blank" rel="noopener" data-analytics-placement="contact_cv" data-analytics-label="cv ai creative">
                CV · Graphic &amp; AI Creative ↓
              </a>
              <a className="social" href="/cv/Dang-Pham-CV-UIUX.pdf" target="_blank" rel="noopener" data-analytics-placement="contact_cv" data-analytics-label="cv ui ux">
                CV · UI / UX ↓
              </a>
            </div>
            <div className="socials">
              <a
                className="social"
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-placement="contact_social"
                data-analytics-section-context="contact"
                data-analytics-label="LinkedIn"
              >
                LinkedIn ↗
              </a>
              <a
                className="social"
                href={siteConfig.links.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-placement="contact_social"
                data-analytics-section-context="contact"
                data-analytics-label="Dribbble"
              >
                Dribbble ↗
              </a>
              <a
                className="social"
                href={siteConfig.links.behance}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-placement="contact_social"
                data-analytics-section-context="contact"
                data-analytics-label="Behance"
                data-destination-type="behance"
              >
                Behance ↗
              </a>
              <a
                className="social"
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics-placement="contact_social"
                data-analytics-section-context="contact"
                data-analytics-label="GitHub"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
