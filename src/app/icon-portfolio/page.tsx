import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
// Shares the illustration page's layout so both collection pages read as one family.
import styles from "../illustration-portfolio/page.module.css";
import own from "./page.module.css";

export const metadata: Metadata = {
  title: "Icon Portfolio",
  alternates: { canonical: "/icon-portfolio" },
  description:
    "PNHD Icons by Dang Pham: 23 original icon packs, 463 icons, each in 16 styles with static SVG, animated SVG and Lottie versions.",
};

const covers = [
  ["Finance & Banking", "Line", "finance-line"],
  ["E-commerce & Shopping", "Neon", "ecommerce-neon"],
  ["AI & Technology", "Gradient", "ai-tech-gradient"],
  ["Gaming & Esports", "Pixel art", "gaming-pixel"],
  ["Food & Drink", "Marker", "food-marker"],
  ["Travel & Tourism", "Sticker", "travel-sticker"],
  ["Health & Medical", "Duotone", "health-duotone"],
  ["Lunar New Year", "Hand-drawn", "lunar-new-year-doodle"],
] as const;

const heroCovers = [covers[0], covers[1], covers[3], covers[4]];

const styleSet = [
  ["line", "Line"], ["bold", "Bold"], ["thin", "Thin"], ["sharp", "Sharp"],
  ["duotone", "Duotone"], ["bulk", "Bulk"], ["broken", "Broken line"], ["gradient", "Gradient"],
  ["doodle", "Hand-drawn"], ["marker", "Marker"], ["pixel", "Pixel art"], ["dotmatrix", "Dot matrix"],
  ["retro", "Retro offset"], ["sticker", "Sticker"], ["tile", "App tile"], ["neon", "Neon"],
] as const;

const motion = [
  ["Piggy bank", "finance-piggy-bank"], ["Thunderstorm", "weather-thunderstorm"], ["Like", "social-like"],
  ["AI sparkles", "ai-tech-ai-sparkles"], ["Shield check", "security-shield-check"], ["Equalizer", "media-equalizer"],
  ["Paw", "pets-paw"], ["Burger", "food-burger"],
] as const;

const packs = [
  "UI Essentials", "Finance & Banking", "E-commerce", "Business & Office", "AI & Technology", "Health & Medical",
  "Travel", "Weather", "Social", "Education", "Food & Drink", "Crypto & Web3", "Fitness & Sport", "Marketing & SEO",
  "Real Estate", "Music & Media", "Security", "Logistics", "Beauty & Spa", "Pets", "Kids & Baby", "Gaming",
  "Lunar New Year",
];

const stats = [
  ["23", "themed icon packs"],
  ["463", "original icons"],
  ["16", "styles generated from one drawing"],
  ["SVG · Lottie", "static, animated SVG and Lottie JSON"],
] as const;

export default function IconPortfolioPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Icon portfolio · Dang Pham</p>
          <h1>Icon systems that move.</h1>
          <p className={styles.lead}>
            PNHD Icons: evergreen and seasonal packs drawn on one 24px grid. Every icon ships in 16
            styles, from clean line to pixel art and neon, with a short looping animation.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryAction} href="#styles">
              See the styles
            </a>
            <Link className={styles.secondaryAction} href="/illustration-portfolio">
              Illustration portfolio
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual} aria-label="Selected icon pack covers">
          {heroCovers.map(([title, style, file]) => (
            <div className={styles.heroTile} key={file}>
              <Image src={`/icon-portfolio/covers/${file}.svg`} alt={`${title} icon pack, ${style} style`} width={2400} height={1600} priority />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.stats} aria-label="Collection details">
        {stats.map(([value, label]) => (
          <div className={styles.stat} key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className={styles.section} id="styles">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>One drawing · sixteen styles</p>
            <h2>Same icon, every style, already animated.</h2>
          </div>
          <p>
            Each icon is drawn once as geometry plus a motion spec. A build step turns it into every
            style below, so stroke, corners and timing stay consistent across the whole library.
          </p>
        </div>

        <div className={own.styleGrid}>
          {styleSet.map(([file, label]) => (
            <figure className={own.styleTile} key={file}>
              <div className={own.iconChip}>
                <img src={`/icon-portfolio/styles/${file}.svg`} alt={`Add to cart icon, ${label} style`} width={64} height={64} loading="lazy" />
              </div>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Selected packs</p>
            <h2>Built for marketplaces, themed for real use.</h2>
          </div>
          <p>
            Topics chosen from what sells year-round on icon marketplaces, plus seasonal sets released
            ahead of the holiday. A few of the 23 packs, each shown in one of its 16 styles:
          </p>
        </div>

        <div className={styles.sampleGrid}>
          {covers.map(([title, style, file]) => (
            <div className={styles.sampleCard} key={file}>
              <div className={styles.sampleArt}>
                <Image src={`/icon-portfolio/covers/${file}.svg`} alt={`${title} icon pack, ${style} style`} width={2400} height={1600} />
              </div>
              <div className={styles.sampleTitle}>
                {title} · {style}
              </div>
            </div>
          ))}
        </div>

        <ul className={own.packList} aria-label="All packs">
          {packs.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Motion</p>
            <h2>Small loops with a purpose.</h2>
          </div>
          <p>
            Every animation starts and ends on the static pose, so the animated file can replace the
            static one without a jump. Loops run 1.6 s and stop for people who prefer reduced motion.
          </p>
        </div>

        <div className={own.motionRow}>
          {motion.map(([label, file]) => (
            <figure className={own.styleTile} key={file}>
              <div className={own.iconChip}>
                <img src={`/icon-portfolio/motion/${file}.svg`} alt={`${label} animated icon`} width={64} height={64} loading="lazy" />
              </div>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.craftSection}>
        <div className={styles.craftIntro}>
          <p className={styles.eyebrow}>Icon craft</p>
          <h2>Consistent by construction.</h2>
          <p>
            One source file per pack drives every style and format, which keeps all 7,408 icon variants
            consistent and easy to extend.
          </p>
        </div>

        <div className={styles.craftGrid}>
          <div>
            <h3>One grid, one stroke</h3>
            <p>
              All icons sit on a 24 × 24 grid with 2px padding, a 1.5px base stroke, round caps and
              one accent part per icon for duotone and colour styles.
            </p>
          </div>
          <div>
            <h3>Three formats</h3>
            <p>
              Editable static SVG, animated SVG driven by CSS (no scripts), and Lottie JSON at 60 fps
              for apps and After Effects workflows.
            </p>
          </div>
          <div>
            <h3>Ready to publish</h3>
            <p>
              Each pack and style comes with 3:2 cover art and metadata: titles, descriptions and
              tags sized to marketplace limits.
            </p>
          </div>
          <div>
            <h3>Original drawings</h3>
            <p>
              No traced or stock icon sets and no brand logos. The packs were developed with
              AI-assisted, code-authored vector construction and reviewed icon by icon.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.footerCta}>
        <div>
          <p className={styles.eyebrow}>Dang Pham · Graphic & AI Creative Designer</p>
          <h2>Icons and illustration as systems.</h2>
        </div>
        <div className={styles.footerLinks}>
          <Link href="/illustration-portfolio">Illustration portfolio</Link>
          <a href="https://dribbble.com/pnhd" target="_blank" rel="noreferrer">
            Dribbble
          </a>
          <Link href="/">Full portfolio</Link>
        </div>
      </section>
    </main>
  );
}
