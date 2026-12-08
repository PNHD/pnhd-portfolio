import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lazada 12.12 Mega Kick-off — Campaign Event Visuals",
  description:
    "Freelance campaign and event visuals for Lazada Vietnam's Mega 12.12 & Tết 2025 seller kick-off: backdrops, agenda banners, invitation, lockups and print standees.",
  alternates: { canonical: "/projects/lazada-12-12" },
  openGraph: {
    title: "Lazada 12.12 Mega Kick-off — Campaign Event Visuals",
    description: "Freelance event and campaign visuals for Lazada Vietnam's Mega 12.12 & Tết 2025 kick-off.",
    url: "/projects/lazada-12-12",
    type: "article",
    images: [{ url: "/projects/lazada-12-12/og.jpg", width: 1200, height: 630 }],
  },
};

const IMG = "/projects/lazada-12-12";

const FACTS = [
  { label: "Client", value: "Lazada Vietnam" },
  { label: "Role", value: "Freelance banner / event designer" },
  { label: "Event", value: "Mega 12.12 & Tết 2025 kick-off, HCMC" },
  { label: "Period", value: "Nov 2024" },
  { label: "Status", value: "Delivered client work" },
];

const WIDE = [
  { src: `${IMG}/backdrop-alt.webp`, alt: "Alternate stage backdrop with Lazzie mascot and voucher elements", label: "Backdrop / alternate" },
  { src: `${IMG}/invitation-letter.webp`, alt: "Seller invitation letter with event agenda", label: "Invitation letter" },
  { src: `${IMG}/communication-banner.webp`, alt: "Mega 12.12 kick-off agenda and check-in banner with QR registration", label: "Agenda banner / 12.12" },
  { src: `${IMG}/communication-banner-tet.webp`, alt: "Kick-off agenda banner adapted for the 12.12 and Tết 2025 campaign", label: "Agenda banner / Tết 2025" },
];

const PORTRAIT = [
  { src: `${IMG}/standee-online-friday.webp`, alt: "Online Friday print standee with voucher tiers and QR codes", label: "Standee / Online Friday" },
  { src: `${IMG}/standee-festival.webp`, alt: "Festival sale print standee with voucher tiers and QR codes", label: "Standee / Festival sale" },
  { src: `${IMG}/hashtag-lockup.webp`, alt: "Mega 12.12 Siêu Sale Rẻ Hết hashtag lockup", label: "Hashtag lockup" },
];

const STEPS = [
  { label: "KV", title: "Start from the campaign key visual", body: "Lazada supplied the 12.12 key visual, Lazzie mascot and brand playbook. The job was to carry that system into event formats without drifting from it." },
  { label: "STAGE", title: "Stage backdrop variants", body: "Wide-format backdrops for the kick-off stage, with the campaign lockup, mascot and voucher elements arranged for distance reading." },
  { label: "INFO", title: "Agenda, check-in and invitation", body: "Dense schedules and booth information laid out on the pink campaign system so sellers could scan times, stations and the QR registration quickly." },
  { label: "PRINT", title: "Standees, leaflets and lockups", body: "Portrait print pieces and Vietnamese hashtag lockups, exported for print and for on-screen use across the event." },
];

export default function LazadaCaseStudy() {
  return (
    <article className="project-case wrap case">
      <Link className="case-back" href="/#projects">
        ← Back to projects
      </Link>

      <header className="project-case-hero project-case-hero-media">
        <div className="case-hero-copy">
          <div className="kicker">Freelance client work · Lazada Vietnam</div>
          <h1 className="case-title dsp">Lazada 12.12 Mega Kick-off</h1>
          <p className="case-blurb">
            Event and campaign visuals for Lazada&apos;s Mega 12.12 &amp; Tết 2025 seller kick-off in
            Ho Chi Minh City: stage backdrops, agenda banners, invitation, hashtag lockups and
            print standees, adapted from Lazada&apos;s campaign key visual.
          </p>
        </div>

        <figure className="case-hero-media-block">
          <div className="case-product-shot" style={{ aspectRatio: "1800 / 1088", minHeight: 0 }}>
            <img
              src={`${IMG}/backdrop-main.webp`}
              alt="Lazada Mega 12.12 kick-off stage backdrop with the Lazzie mascot"
              style={{ minHeight: 0 }}
            />
            <div className="case-media-hud mono" aria-hidden="true">
              <span>CLIENT WORK</span>
              <span>2024</span>
            </div>
          </div>
          <figcaption>
            Lazada brand, Lazzie mascot and campaign key visual © Lazada. Shown as portfolio work.
          </figcaption>
        </figure>
      </header>

      <dl className="facts" aria-label="Lazada 12.12 case-study facts">
        {FACTS.map((fact) => (
          <div className="fact" key={fact.label}>
            <dt className="k">{fact.label}</dt>
            <dd className="v">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section className="case-detail-section" id="deliverables">
        <div className="case-section-split">
          <div className="case-detail-head">
            <div className="work-cat mono">Deliverables</div>
            <h2 className="dsp">One campaign system, many event formats.</h2>
          </div>
          <p className="case-section-lede">
            Final exported files from the project. The same key visual had to work on a stage
            backdrop, an information-heavy agenda, a printed invitation and narrow standees.
          </p>
        </div>
        <div className="case-screens">
          {WIDE.map((s) => (
            <figure className="case-screen" key={s.src}>
              <img src={s.src} alt={s.alt} loading="lazy" />
              <figcaption className="mono">{s.label}</figcaption>
            </figure>
          ))}
        </div>
        <div className="case-screens case-screens-3">
          {PORTRAIT.map((s) => (
            <figure className="case-screen" key={s.src}>
              <img src={s.src} alt={s.alt} loading="lazy" />
              <figcaption className="mono">{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="case-story-grid" id="brief">
        <div className="case-story-block">
          <div className="work-cat mono">Brief</div>
          <h2 className="dsp">Bring the 12.12 campaign into the room.</h2>
          <p>
            Lazada hosted a kick-off for sellers ahead of the 12.12 and Tết 2025 sales season. The
            event needed on-brand visuals for the stage, check-in, schedule and print handouts.
          </p>
        </div>
        <div className="case-story-block">
          <div className="work-cat mono">My role</div>
          <h2 className="dsp">Freelance designer on the event set.</h2>
          <p>
            Working freelance for Lazada (Nov 2024 – Feb 2025), I adapted the supplied key visual
            into the event formats shown here, laid out the agenda and invitation content, and
            prepared files for large-format and print output.
          </p>
        </div>
      </section>

      <section className="case-detail-section" id="workflow">
        <div className="case-section-split">
          <div className="case-detail-head">
            <div className="work-cat mono">How it was built</div>
            <h2 className="dsp">From key visual to print-ready files.</h2>
          </div>
          <p className="case-section-lede">
            No invented metrics: this case shows the shipped files and the adaptation work behind
            them.
          </p>
        </div>
        <div className="case-production-rail">
          {STEPS.map((step, index) => (
            <div className="case-production-step" key={step.title}>
              <span className="mono">{String(index + 1).padStart(2, "0")} / {step.label}</span>
              <b>{step.title}</b>
              <p>{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="case-detail-section case-result-section" id="result">
        <div>
          <div className="work-cat mono">What this demonstrates</div>
          <h2 className="dsp">Shipped e-commerce campaign work for a major platform.</h2>
        </div>
        <div className="case-proof-list">
          {["Campaign KV adaptation", "Event & stage design", "Information layout", "Print production", "Vietnamese typography", "Brand-guideline compliance"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <div className="case-next case-next-split">
        <Link className="view-all" href="/work">
          ← Full work archive
        </Link>
        <Link className="view-all" href="/projects/thien-kim">
          Next: Thiên Kim AI production →
        </Link>
      </div>
    </article>
  );
}
