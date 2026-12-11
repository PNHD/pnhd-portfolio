import Link from "next/link";
import type { Metadata } from "next";
import { ThienKimContinuity } from "@/components/thien-kim-continuity";
import { ThienKimProduction } from "@/components/thien-kim-production";
import { ThienKimSystem } from "@/components/thien-kim-system";

export const metadata: Metadata = {
  title: "Thiên Kim — AI Character Art Direction & Video Workflow",
  description:
    "Independent case study for Thiên Kim: character art direction and a repeatable AI image/video workflow demonstrated through eight selected looks, four local videos, continuity rules, routing and quality control.",
  alternates: { canonical: "/projects/thien-kim" },
};

const TIKTOK = "https://www.tiktok.com/@tieu.thienkim";

type Look = {
  src: string;
  alt: string;
  label: string;
  featured?: boolean;
};

const looks: readonly Look[] = [
  {
    src: "/projects/thien-kim/look-floral.webp",
    alt: "Thiên Kim in a floral dress in a sunlit stone alley, framed as a close portrait",
    label: "Floral / close portrait",
    featured: true,
  },
  {
    src: "/projects/thien-kim/look-white-denim.webp",
    alt: "Thiên Kim in a white top with wide light-blue denim at a bright cafe exterior",
    label: "White + wide denim",
  },
  {
    src: "/projects/thien-kim/look-casual-street.webp",
    alt: "Thiên Kim in a white graphic T-shirt and denim shorts on a quiet sunlit street",
    label: "Casual streetwear",
  },
  {
    src: "/projects/thien-kim/look-pink.webp",
    alt: "Thiên Kim in a white dress with a cropped pink jacket and double ponytails",
    label: "Feminine styling",
  },
  {
    src: "/projects/thien-kim/look-strawberry.webp",
    alt: "Thiên Kim in a strawberry graphic T-shirt with a red skirt and red sneakers",
    label: "Graphic OOTD",
  },
  {
    src: "/projects/thien-kim/look-devil.webp",
    alt: "Thiên Kim in a black devil-inspired costume with small red horns",
    label: "Costume variation",
  },
  {
    src: "/projects/thien-kim/look-blue-street.webp",
    alt: "Thiên Kim in a white top and pale blue shorts on a bright outdoor set",
    label: "Clean daytime look",
  },
  {
    src: "/projects/thien-kim/look-blue-home.webp",
    alt: "Thiên Kim in a white top and pale blue shorts in a softly lit interior",
    label: "Interior variation",
  },
];

const videos = [
  {
    src: "/projects/thien-kim/video-green.mp4",
    poster: "/projects/thien-kim/video-green-poster.webp",
    title: "Green look",
    note: "Short-form styling and motion output.",
  },
  {
    src: "/projects/thien-kim/video-lookbook.mp4",
    poster: "/projects/thien-kim/video-lookbook-poster.webp",
    title: "Winter lookbook",
    note: "Outfit changes on a studio backdrop, one consistent face across every look.",
  },
  {
    src: "/projects/thien-kim/video-grey-knit.mp4",
    poster: "/projects/thien-kim/video-grey-knit-poster.webp",
    title: "Grey knit",
    note: "Close-up expression and hand-gesture motion in a soft interior.",
  },
  {
    src: "/projects/thien-kim/video-qipao.mp4",
    poster: "/projects/thien-kim/video-qipao-poster.webp",
    title: "Qipao",
    note: "A cinematic qipao sequence with fan and umbrella, held to one look across shots.",
  },
] as const;

export default function ThienKimCaseStudy() {
  return (
    <article className="project-case wrap case thien-kim-case">
      <Link className="case-back" href="/#projects">
        ← Back to projects
      </Link>

      <header className="project-case-hero project-case-hero-media">
        <div className="case-hero-copy">
          <div className="kicker">Independent project · Character art direction + AI production</div>
          <h1 className="case-title dsp">Thiên Kim</h1>
          <p className="case-blurb">
            A virtual-character project built as a repeatable visual production system:
            lock the identity, direct the styling, plan the shot, route image-to-video work
            and reject outputs that break continuity.
          </p>

          <div className="case-facts" aria-label="Project facts">
            <div className="case-fact">
              <span className="mono">Project</span>
              <b>Self-directed</b>
            </div>
            <div className="case-fact">
              <span className="mono">Evidence</span>
              <b>8 looks + 4 local videos</b>
            </div>
            <div className="case-fact">
              <span className="mono">Focus</span>
              <b>Identity + art direction</b>
            </div>
            <div className="case-fact">
              <span className="mono">System</span>
              <b>Planning + routing + QC</b>
            </div>
          </div>

          <div className="project-case-actions">
            <a className="btn btn-accent" href={TIKTOK} target="_blank" rel="noopener noreferrer">
              View @tieu.thienkim ↗
            </a>
            <Link className="btn btn-ghost" href="/work">
              View full work
            </Link>
          </div>
        </div>

        <figure className="case-hero-media-block">
          <div className="case-hero-frame tk-hero-frame">
            <img
              src="/projects/thien-kim-collage.webp"
              alt="Editorial collage of Thiên Kim across several outfits and image-generation looks"
              fetchPriority="high"
            />
            <div className="case-media-hud mono" aria-hidden="true">
              <span>8 SELECTED LOOKS</span>
              <span>4 VIDEO OUTPUTS</span>
            </div>
          </div>
          <figcaption>
            The opening evidence is visual first: multiple styling directions around one
            recognizable character before the production-system details.
          </figcaption>
        </figure>
      </header>

      <nav className="case-jump" aria-label="Thiên Kim case study sections">
        <a href="#video-outputs">Video</a>
        <a href="#brief">Overview</a>
        <a href="#visual-range">Visual range</a>
        <a href="#workflow">Workflow</a>
      </nav>

      <section className="case-detail-section tk-video-section" id="video-outputs">
        <div className="case-section-split">
          <div className="case-detail-head">
            <div className="work-cat mono">Selected video outputs</div>
            <h2 className="dsp">Four motion outputs from one character.</h2>
          </div>
          <p className="case-section-lede">
            Each video keeps the same face through outfit, scene and camera changes.
            More published outputs live on TikTok.
          </p>
        </div>

        <div className="tk-video-grid">
          {videos.map((video) => (
            <figure className="tk-video-card" key={video.src}>
              <div className="tk-video-stage">
                <video
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  poster={video.poster}
                  aria-label={`Thiên Kim video output: ${video.title}`}
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video element.
                </video>
              </div>
              <figcaption>
                <strong>{video.title}</strong>
                <span>{video.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>


      <section className="case-story-grid" id="brief">
        <div className="case-story-block">
          <div className="work-cat mono">Problem</div>
          <h2 className="dsp">A good generated frame is not a repeatable character.</h2>
          <p>
            One recognizable identity has to survive changes in outfit, hair,
            environment, framing and motion. The design problem is deciding what stays
            locked, what can vary and when an output should be rejected.
          </p>
        </div>
        <div className="case-story-block">
          <div className="work-cat mono">My role</div>
          <h2 className="dsp">Art direction, shot planning and production-system design.</h2>
          <p>
            I define identity anchors, styling direction, shot logic, prompt/reference
            strategy, production routing and review criteria, then apply those rules to
            repeatable image and short-form video outputs.
          </p>
        </div>
      </section>

      <section className="case-detail-section tk-visual-section" id="visual-range">
        <div className="case-section-split">
          <div className="case-detail-head">
            <div className="work-cat mono">Visual range</div>
            <h2 className="dsp">One identity, deliberately different looks.</h2>
          </div>
          <p className="case-section-lede">
            Eight selected outputs span casual streetwear, feminine styling, costume,
            interior and outdoor scenes while keeping the same character identity
            readable across styling changes.
          </p>
        </div>

        <div className="tk-look-grid">
          {looks.map((look) => (
            <figure className={`tk-look${look.featured ? " tk-look-featured" : ""}`} key={look.src}>
              <img src={look.src} alt={look.alt} loading="lazy" decoding="async" />
              <figcaption className="mono">{look.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ponytail: native <details>, no JS; links to #continuity etc. auto-open it in Chromium */}
      <details className="tk-workflow" id="workflow">
        <summary>
          <div>
            <div className="work-cat mono">Workflow</div>
            <h2 className="dsp">Lock the identity, plan the shot, route the motion, reject what drifts.</h2>
          </div>
          <span className="view-all" aria-hidden="true">
            <span className="tk-toggle-open">Show the full workflow +</span>
            <span className="tk-toggle-close">Hide workflow −</span>
          </span>
        </summary>
        <ol className="tk-steps">
          <li>
            <b>Lock the identity</b>
            <span>Face, hair and proportion anchors that every look must keep.</span>
          </li>
          <li>
            <b>Plan the shot</b>
            <span>Styling, scene and framing decided before anything is generated.</span>
          </li>
          <li>
            <b>Route the motion</b>
            <span>Pick the image-to-video route that fits the shot, not the other way round.</span>
          </li>
          <li>
            <b>Review and reject</b>
            <span>Outputs that break continuity are cut, not patched.</span>
          </li>
        </ol>
        <ThienKimContinuity />
        <ThienKimProduction />
      <section className="case-detail-section" id="production-pack">
        <div className="case-section-split">
          <div className="case-detail-head">
            <div className="work-cat mono">Structured production pack</div>
            <h2 className="dsp">Idea → storyboard → production prompts → saved pack.</h2>
          </div>
          <p className="case-section-lede">
            This independent workflow keeps planning and production artifacts connected,
            so a selected direction can be reviewed and saved as a usable production pack.
          </p>
        </div>
        <div className="case-proof-list">
          <span>Cloudflare Workers</span>
          <span>Hono</span>
          <span>D1</span>
          <span>TypeScript</span>
        </div>
      </section>
        <ThienKimSystem />
      </details>




      <section className="case-detail-section case-result-section">
        <div>
          <div className="work-cat mono">What this demonstrates</div>
          <h2 className="dsp">AI media treated as art direction plus a production system.</h2>
        </div>
        <div className="case-proof-list">
          <span>Virtual-character direction</span>
          <span>Identity continuity rules</span>
          <span>Outfit and scene variation</span>
          <span>Short-form shot planning</span>
          <span>Reference-led image generation</span>
          <span>Image-to-video direction</span>
          <span>Workflow routing</span>
          <span>Structured quality control</span>
        </div>
      </section>


      <div className="case-next case-next-split">
        <Link
          className="view-all"
          href="/projects/wwm-build-lab"
          data-analytics-event="work_opened"
          data-analytics-placement="case_previous"
          data-analytics-section-context="projects"
          data-project-slug="wwm-build-lab"
          data-project-name="WWM Build Lab"
        >
          ← Previous: WWM Build Lab
        </Link>
        <Link
          className="view-all"
          href="/projects/wwm-homestead"
          data-analytics-event="work_opened"
          data-analytics-placement="case_next"
          data-analytics-section-context="projects"
          data-project-slug="wwm-homestead"
          data-project-name="WWM Homestead Planner"
        >
          Next: WWM Homestead Planner →
        </Link>
      </div>
    </article>
  );
}
