import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Illustration Portfolio",
  alternates: { canonical: "/illustration-portfolio" },
  description:
    "Selected vector illustration work by Dang Pham, including the Soft Systems SaaS onboarding and product-state illustration collection and animated riso-print scene sets: Everyday, Work, Seasons, Wellness, Love, Travel, Tech, Education, Pets and Sports.",
};

const groups = [
  {
    label: "01",
    title: "Onboarding",
    description: "Friendly product moments for setup, first-run guidance and automation.",
    samples: [
      ["Welcome", "/illustration-portfolio/soft-systems/welcome.svg"],
      ["Setup Automation", "/illustration-portfolio/soft-systems/setup-automation.svg"],
    ],
  },
  {
    label: "02",
    title: "Empty states",
    description: "Clear, low-noise visuals for quiet screens and zero-data moments.",
    samples: [
      ["No Search Results", "/illustration-portfolio/soft-systems/no-search-results.svg"],
      ["Empty Calendar", "/illustration-portfolio/soft-systems/empty-calendar.svg"],
    ],
  },
  {
    label: "03",
    title: "Error & system states",
    description: "Useful metaphors for interruptions, permissions and system feedback.",
    samples: [
      ["Page Not Found", "/illustration-portfolio/soft-systems/page-not-found.svg"],
      ["Access Denied", "/illustration-portfolio/soft-systems/access-denied.svg"],
    ],
  },
  {
    label: "04",
    title: "Success states",
    description: "Positive confirmation scenes for completed actions and progress milestones.",
    samples: [
      ["Account Created", "/illustration-portfolio/soft-systems/account-created.svg"],
      ["Goal Achieved", "/illustration-portfolio/soft-systems/goal-achieved.svg"],
    ],
  },
] as const;

const heroSamples = [
  ["Welcome", "/illustration-portfolio/soft-systems/welcome.svg"],
  ["No Search Results", "/illustration-portfolio/soft-systems/no-search-results.svg"],
  ["Access Denied", "/illustration-portfolio/soft-systems/access-denied.svg"],
  ["Goal Achieved", "/illustration-portfolio/soft-systems/goal-achieved.svg"],
] as const;

const risoScenes = [
  ["Deep focus", "deep-focus"],
  ["Video call", "video-call"],
  ["Shopping day", "shopping"],
  ["Reading nook", "reading"],
  ["Morning yoga", "yoga"],
  ["On the way", "delivery"],
  ["Celebrate", "celebrate"],
  ["Garden care", "garden"],
  ["Off we go", "travel"],
  ["Home cooking", "cooking"],
  ["Big idea", "brainstorm"],
  ["Dog walk", "dog-walk"],
] as const;

const risoSets = [
  {
    id: "riso-work",
    title: "Riso Work",
    note: "Meetings, launches, deep focus and small wins at work.",
    scenes: [
      ["Team meeting", "meeting"],
      ["Growth analytics", "analytics"],
      ["Coding", "coding"],
      ["Launch day", "launch"],
      ["Inbox zero", "inbox"],
      ["Deal done", "deal"],
      ["On time", "time"],
      ["Goal reached", "target"],
      ["Presentation", "presentation"],
      ["Sticky notes", "sticky-notes"],
      ["Coffee break", "coffee-break"],
      ["Big idea", "big-idea"],
      ["Teamwork", "teamwork"],
      ["Schedule", "schedule"],
      ["Send it", "send-off"],
      ["Achievement", "trophy"],
      ["Focus mode", "focus"],
      ["Working late", "late-night"],
      ["Work from home", "remote"],
      ["Report", "report"],
    ],
  },
  {
    id: "riso-seasons",
    title: "Riso Seasons",
    note: "Holidays and weather moments across the year.",
    scenes: [
      ["Christmas tree", "christmas"],
      ["Trick or treat", "halloween"],
      ["Lunar New Year", "tet"],
      ["Valentine", "valentine"],
      ["Beach day", "beach"],
      ["Autumn leaves", "autumn"],
      ["Snow day", "winter"],
      ["Birthday", "birthday"],
      ["New Year", "new-year"],
      ["Easter eggs", "easter"],
      ["Spring garden", "spring"],
      ["Rainy day", "rainy-day"],
      ["Ice cream", "ice-cream"],
      ["Kite day", "kite"],
      ["Lantern festival", "lantern"],
      ["Pumpkin season", "pumpkins"],
      ["Snowman", "snowman"],
      ["Gift wrapping", "gift-wrap"],
      ["Hot cocoa", "cocoa"],
      ["Sledding", "sled"],
    ],
  },
  {
    id: "riso-wellness",
    title: "Riso Wellness",
    note: "Movement, rest and self-care routines.",
    scenes: [
      ["Morning run", "running"],
      ["Meditation", "meditation"],
      ["Good sleep", "sleep"],
      ["Stay hydrated", "hydration"],
      ["Eat well", "food"],
      ["Check-up", "doctor"],
      ["Strength", "workout"],
      ["Jump rope", "jump-rope"],
      ["Yoga", "yoga"],
      ["Bike ride", "bike"],
      ["Swimming", "swim"],
      ["Stretching", "stretch"],
      ["Dog walk", "dog-walk"],
      ["Journaling", "journal"],
      ["Reading", "reading"],
      ["Brushing teeth", "teeth"],
      ["Bubble bath", "bath"],
      ["Tea time", "tea"],
      ["Dance", "dance"],
      ["Talk it out", "talk"],
    ],
  },
  {
    id: "riso-love",
    title: "Riso Love",
    note: "Small gestures of affection, from love letters to coffee dates.",
    scenes: [
      ["Love letter", "love-letter"],
      ["Holding hands", "holding-hands"],
      ["Flower bouquet", "bouquet"],
      ["Heart chocolates", "chocolates"],
      ["Love message", "phone-love"],
      ["Cupid arrow", "cupid"],
      ["Lovebirds", "lovebirds"],
      ["Heart balloons", "balloons"],
      ["Coffee date", "coffee-date"],
      ["Proposal", "proposal"],
      ["Love mail", "love-mail"],
      ["Self love", "hug-heart"],
      ["Love song", "love-song"],
      ["Heart cookies", "heart-cookies"],
      ["Teddy bear", "teddy"],
      ["Love locks", "love-lock"],
      ["Heart kite", "heart-kite"],
      ["Couple selfie", "couple-selfie"],
      ["Video call love", "video-call"],
      ["Valentine gift", "gift"],
    ],
  },
  {
    id: "riso-travel",
    title: "Riso Travel",
    note: "Trips, journeys and holiday moments, from packing to the sunset pier.",
    scenes: [
      ["Packing", "packing"],
      ["Airport", "airport"],
      ["Window view", "window-view"],
      ["Passport", "passport"],
      ["Route map", "map"],
      ["Sightseeing photo", "photo"],
      ["Island holiday", "island"],
      ["Hiking", "hiking"],
      ["Road trip", "road-trip"],
      ["Train journey", "train"],
      ["Hot air balloon", "balloon"],
      ["City selfie", "city"],
      ["Hotel check-in", "hotel"],
      ["Camping", "camping"],
      ["Sailing", "sailing"],
      ["Souvenirs", "souvenir"],
      ["Street food", "street-food"],
      ["Postcard", "postcard"],
      ["Explore", "binoculars"],
      ["Sunset pier", "sunset"],
    ],
  },
  {
    id: "riso-tech",
    title: "Riso Tech",
    note: "Technology, AI and digital life, from a robot high five to a satellite in orbit.",
    scenes: [
      ["AI chat", "ai-chat"],
      ["Robot friend", "robot-helper"],
      ["Virtual reality", "vr-headset"],
      ["Smart home", "smart-home"],
      ["Drone flight", "drone"],
      ["3D printing", "3d-printing"],
      ["Cloud upload", "cloud-upload"],
      ["Smartwatch", "smartwatch"],
      ["Gaming", "gaming"],
      ["Podcast", "podcast"],
      ["Charging", "charging"],
      ["Cyber security", "cyber-security"],
      ["Voice assistant", "voice-assistant"],
      ["Electric car", "electric-car"],
      ["Microchip", "microchip"],
      ["Solar power", "solar-power"],
      ["AI art", "ai-art"],
      ["Satellite", "satellite"],
      ["Tap to pay", "tap-to-pay"],
      ["Music streaming", "music-stream"],
    ],
  },
  {
    id: "riso-education",
    title: "Riso Education",
    note: "School, study and learning, from the first walk to school to caps in the air.",
    scenes: [
      ["Back to school", "back-to-school"],
      ["Library", "library"],
      ["Online class", "online-class"],
      ["Exam", "exam"],
      ["Graduation", "graduation"],
      ["Science lab", "science-lab"],
      ["Blackboard lesson", "blackboard"],
      ["Art class", "art-class"],
      ["Music lesson", "music-lesson"],
      ["Geography", "globe"],
      ["Astronomy", "telescope"],
      ["Homework", "homework"],
      ["Raise your hand", "raise-hand"],
      ["ABC blocks", "abc-blocks"],
      ["School bus", "school-bus"],
      ["Microscope", "microscope"],
      ["Language learning", "language"],
      ["Top grade", "a-plus"],
      ["Note taking", "note-taking"],
      ["Group study", "group-study"],
    ],
  },
  {
    id: "riso-pets",
    title: "Riso Pets",
    note: "Life with dogs, cats and small pets, from a dog walk to a hamster on its wheel.",
    scenes: [
      ["Dog walk", "dog-walk"],
      ["Playing fetch", "fetch"],
      ["Cat nap", "cat-nap"],
      ["Feeding time", "feeding"],
      ["Goldfish bowl", "fishbowl"],
      ["Pet parrot", "parrot"],
      ["Bath time", "bath-time"],
      ["Vet visit", "vet"],
      ["Grooming", "grooming"],
      ["Bunny garden", "bunny"],
      ["Hamster wheel", "hamster"],
      ["Cat and yarn", "cat-yarn"],
      ["Pet adoption", "adoption"],
      ["Dog house", "doghouse"],
      ["Cuddle time", "cuddle"],
      ["Pet turtle", "turtle"],
      ["Dog training", "training"],
      ["Aquarium", "aquarium"],
      ["Birdcage", "birdcage"],
      ["Pet selfie", "pet-selfie"],
    ],
  },
  {
    id: "riso-sports",
    title: "Riso Sports",
    note: "Riso Sports: 20 animated scenes (soccer, tennis, yoga, surfing, podium and more)",
    scenes: [
      ["Soccer", "soccer"],
      ["Basketball", "basketball"],
      ["Tennis", "tennis"],
      ["Running", "running"],
      ["Cycling", "cycling"],
      ["Swimming", "swimming"],
      ["Yoga", "yoga"],
      ["Gym workout", "gym"],
      ["Boxing", "boxing"],
      ["Golf", "golf"],
      ["Skate park", "skateboarding"],
      ["Surfing", "surfing"],
      ["Skiing", "skiing"],
      ["Baseball", "baseball"],
      ["Volleyball", "volleyball"],
      ["Winner podium", "podium"],
      ["Hiking", "hiking"],
      ["Archery", "archery"],
      ["Kayaking", "kayaking"],
      ["Sports fan", "sports-fan"],
    ],
  },
] as const;

const craftNotes = [
  ["40", "distinct scenes in the full collection"],
  ["4", "product-state groups"],
  ["SVG + PNG", "editable vector + transparent raster"],
  ["3000 × 3000", "high-resolution PNG exports"],
] as const;

export default function IllustrationPortfolioPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Illustration portfolio · Dang Pham</p>
          <h1>Illustration systems for digital products.</h1>
          <p className={styles.lead}>
            Selected vector work focused on SaaS onboarding, empty states, system feedback and
            success moments — designed as cohesive families rather than isolated one-off scenes.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryAction} href="#soft-systems">
              View selected work
            </a>
            <Link className={styles.secondaryAction} href="/">
              Main portfolio
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual} aria-label="Selected Soft Systems illustrations">
          {heroSamples.map(([title, src]) => (
            <div className={styles.heroTile} key={title}>
              <Image src={src} alt={`${title} vector illustration`} width={1600} height={1600} priority />
              <span>{title}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.stats} aria-label="Collection details">
        {craftNotes.map(([value, label]) => (
          <div className={styles.stat} key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className={styles.section} id="soft-systems">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Selected collection · Soft Systems</p>
            <h2>SaaS onboarding & product-state illustrations</h2>
          </div>
          <p>
            A 40-scene vector family spanning the full product lifecycle. The visual language uses
            rounded geometry, deep-ink outlines, blue focal objects and restrained cyan, coral and
            amber accents for a clean editorial product feel.
          </p>
        </div>

        <div className={styles.groupList}>
          {groups.map((group) => (
            <article className={styles.groupSection} key={group.title}>
              <div className={styles.groupMeta}>
                <span>{group.label}</span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
              </div>

              <div className={styles.sampleGrid}>
                {group.samples.map(([title, src]) => (
                  <div className={styles.sampleCard} key={title}>
                    <div className={styles.sampleArt}>
                      <Image src={src} alt={`${title} vector illustration`} width={1600} height={1600} />
                    </div>
                    <div className={styles.sampleTitle}>{title}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} id="riso-everyday">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Selected collection · Riso Everyday</p>
            <h2>Animated riso-print scenes of everyday life</h2>
          </div>
          <p>
            A self-directed 192-scene vector series: the 12-scene Everyday set plus nine 20-scene
            square sets. Three spot inks overprint like a risograph, with
            grain, halftone and slight misregistration. Each scene loops a small acted moment in
            CSS and holds still when reduced motion is on.
          </p>
        </div>

        <div className={styles.risoGrid}>
          {risoScenes.map(([title, file]) => (
            <div className={styles.sampleCard} key={file}>
              <div className={styles.sampleArt}>
                <Image
                  src={`/illustration-portfolio/riso/${file}.svg`}
                  alt={`${title}, animated riso-style vector illustration`}
                  width={800}
                  height={600}
                />
              </div>
              <div className={styles.sampleTitle}>{title}</div>
            </div>
          ))}
        </div>

        <div className={styles.risoSets}>
          {risoSets.map((set, i) => (
            <details className={styles.risoSet} id={set.id} key={set.id} open={i === 0}>
              <summary>
                <span className={styles.risoSetTitle}>{set.title}</span>
                <span className={styles.risoSetNote}>{set.note}</span>
                <span className={styles.risoSetCount}>{set.scenes.length} scenes</span>
              </summary>
              <div className={styles.risoSetGrid}>
                {set.scenes.map(([title, file]) => (
                  <div className={styles.sampleCard} key={file}>
                    <div className={styles.sampleArt}>
                      <Image
                        src={`/illustration-portfolio/${set.id}/${file}.svg`}
                        alt={`${title}, animated riso-style vector illustration from ${set.title}`}
                        width={800}
                        height={800}
                      />
                    </div>
                    <div className={styles.sampleTitle}>{title}</div>
                  </div>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.craftSection}>
        <div className={styles.craftIntro}>
          <p className={styles.eyebrow}>Vector craft</p>
          <h2>Built to be useful after the preview.</h2>
          <p>
            The full pack contains 40 canonical SVGs and matching transparent PNG exports. Only a
            small selection is shown here as portfolio samples.
          </p>
        </div>

        <div className={styles.craftGrid}>
          <div>
            <h3>Editable sources</h3>
            <p>
              Canonical artwork is native SVG geometry on a 1600 × 1600 canvas, organized as vector
              shapes and paths rather than flattened artwork.
            </p>
          </div>
          <div>
            <h3>Production-ready exports</h3>
            <p>
              Every illustration has a matching 3000 × 3000 RGBA PNG with real alpha transparency
              for direct use in product UI, web and presentation layouts.
            </p>
          </div>
          <div>
            <h3>Clean dependencies</h3>
            <p>
              The SVG files contain no embedded bitmap artwork, external fonts, external stylesheets
              or scripts, keeping the collection portable and straightforward to edit.
            </p>
          </div>
          <div>
            <h3>Original visual system</h3>
            <p>
              No traced stock artwork or vendor-specific interfaces are used. The collection was
              developed with AI-assisted art direction and code-authored vector construction, then
              validated and visually reviewed as a coherent family.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.footerCta}>
        <div>
          <p className={styles.eyebrow}>Dang Pham · Graphic & AI Creative Designer</p>
          <h2>Vector illustration for product experiences.</h2>
        </div>
        <div className={styles.footerLinks}>
          <Link href="/icon-portfolio">Icon portfolio</Link>
          <a href="https://dribbble.com/pnhd" target="_blank" rel="noreferrer">
            Dribbble
          </a>
          <a href="https://www.behance.net/five3105" target="_blank" rel="noreferrer">
            Behance
          </a>
          <Link href="/">Full portfolio</Link>
        </div>
      </section>
    </main>
  );
}
