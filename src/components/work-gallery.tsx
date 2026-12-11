"use client";

import { useMemo, useState } from "react";
import {
  workCategories,
  workItems,
  type WorkCategory,
} from "@/data/portfolio-refresh";
import { pageOneExtraWorkItems } from "@/data/portfolio-page1-extra";
import { legacyExtraWorkItems } from "@/data/portfolio-legacy-extra";
import { dribbbleImage } from "@/lib/dribbble-image";

type Filter = "All" | WorkCategory;

// ponytail: title filter keeps practice shots (Daily UI, copywork, Dribbble invites) off-site; the full set stays on Dribbble
const PRACTICE = /daily ui|copywork|dribbble invite|hello dribbble|facebook redesign/i;

const archiveItems = [
  ...workItems,
  ...pageOneExtraWorkItems,
  ...legacyExtraWorkItems,
].filter((item) => !PRACTICE.test(item.title));

// Pages of 12 (divisible by 2, 3 and 4). When everything is shown, an odd count gets a Dribbble tile so rows stay full.
const STEP = 12;
const DRIBBBLE = "https://dribbble.com/pnhd";

export function WorkGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [shown, setShown] = useState(STEP);
  const items = useMemo(
    () =>
      filter === "All"
        ? archiveItems
        : archiveItems.filter((item) => item.category === filter),
    [filter]
  );
  const needsTile = items.length % 2 === 1;
  const total = items.length + (needsTile ? 1 : 0);
  // Desktop column count is picked from the full total so every page and the final page fill their rows.
  const cols = total % 3 === 0 ? 3 : total % 4 === 0 ? 4 : 2;
  const done = shown >= items.length;

  return (
    <>
      <div className="archive-filters" role="group" aria-label="Filter portfolio work">
        {workCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-chip ${filter === category ? "active" : ""}`}
            aria-pressed={filter === category}
            onClick={() => {
              setFilter(category);
              setShown(STEP);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={`work-grid archive-grid archive-cols-${cols}`} aria-live="polite">
        {items.slice(0, shown).map((item) => (
          <a
            key={item.href}
            className="wcard work-real-card"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.title} — open source work`}
            data-analytics-placement="work_archive_visual"
            data-analytics-section-context="work"
            data-analytics-label={item.title}
          >
            <div className="wthumb work-real-thumb">
              {/* Responsive Dribbble CDN variants are supplied directly for static export. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="work-real-img"
                src={dribbbleImage(item.image, 1000)}
                srcSet={`${dribbbleImage(item.image, 640)} 640w, ${dribbbleImage(item.image, 1000)} 1000w, ${dribbbleImage(item.image, 1400)} 1400w`}
                sizes="(max-width: 1080px) 46vw, (max-width: 1320px) 31vw, 420px"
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
        {done && needsTile ? (
          <a className="wcard archive-more-tile" href={DRIBBBLE} target="_blank" rel="noopener noreferrer" data-analytics-placement="work_archive_dribbble">
            <span className="work-cat mono">Full archive</span>
            <span className="wname dsp">See every shot on Dribbble</span>
            <span className="view-all">dribbble.com/pnhd ↗</span>
          </a>
        ) : null}
      </div>

      {!done ? (
        <div className="work-more">
          <button type="button" className="view-all" onClick={() => setShown((n) => n + STEP)}>
            Show more · {items.length - shown} left
          </button>
        </div>
      ) : null}
    </>
  );
}
