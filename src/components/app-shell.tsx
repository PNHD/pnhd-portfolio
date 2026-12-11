"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

// Lens map for the nav refraction: red = x shift, green = y shift, neutral (128) in the middle, bending only near the edges.
const LENS_MAP =
  "data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'>" +
      "<linearGradient id='x'><stop offset='0' stop-color='#f00'/><stop offset='.08' stop-color='#800000'/><stop offset='.92' stop-color='#800000'/><stop offset='1' stop-color='#000'/></linearGradient>" +
      "<linearGradient id='y' x2='0' y2='1'><stop offset='0' stop-color='#0f0'/><stop offset='.3' stop-color='#008000'/><stop offset='.7' stop-color='#008000'/><stop offset='1' stop-color='#000'/></linearGradient>" +
      "<rect width='100' height='100' fill='url(#x)'/><rect width='100' height='100' fill='url(#y)' style='mix-blend-mode:screen'/></svg>"
  );

// Liquid hover pill: follow the hovered/focused link, with a short squash-and-stretch on the move.
function moveBlob(e: React.SyntheticEvent<HTMLElement>) {
  const a = (e.target as Element).closest("a");
  const links = e.currentTarget;
  const blob = links.querySelector<HTMLElement>(".nav-blob");
  if (!a || !blob) return;
  const x = `${a.offsetLeft}px`;
  const moved = links.classList.contains("blob-on") && links.style.getPropertyValue("--bx") !== x;
  links.style.setProperty("--bx", x);
  links.style.setProperty("--bw", `${a.offsetWidth}px`);
  links.classList.add("blob-on");
  if (moved && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    blob.animate([{ scale: "1 1" }, { scale: "1.12 0.8" }, { scale: "1 1" }], { duration: 480, easing: "ease-out" });
  }
}

function hideBlob(e: React.SyntheticEvent<HTMLElement>) {
  e.currentTarget.classList.remove("blob-on");
}

const NAV = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";

  return (
    <button
      className="theme-sw"
      // ponytail: static label — resolvedTheme is unknown during SSR, a dynamic label caused a hydration mismatch
      aria-label="Toggle light / dark theme"
      onClick={() => setTheme(nextTheme)}
    >
      <span className="knob" aria-hidden="true" />
    </button>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [refract, setRefract] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const mountFrame = requestAnimationFrame(() => {
      setMounted(true);
      setReady(true);
    });
    const t = setTimeout(() => setEntered(true), 250);
    return () => {
      cancelAnimationFrame(mountFrame);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    let lastY = window.scrollY;
    const frame = () => {
      ticking = false;
      const sy = window.scrollY;
      setScrolled(sy > 24);
      // Compact nav while scrolling down, full nav as soon as the user scrolls back up.
      if (Math.abs(sy - lastY) > 6) {
        setCompact(sy > lastY && sy > 200);
        lastY = sy;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(100, Math.max(0, (sy / max) * 100)) : 0;
      const bar = document.querySelector<HTMLElement>(".scroll-prog .pbar i");
      const num = document.querySelector<HTMLElement>(".scroll-prog .sp-num");
      if (bar) bar.style.setProperty("--p", p.toFixed(1) + "%");
      if (num) num.textContent = Math.round(p) + "%";
      const aurora = document.querySelector<HTMLElement>(".aurora");
      if (aurora) aurora.style.transform = `translate3d(0,${(sy * 0.06).toFixed(1)}px,0)`;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Refraction uses an SVG filter in backdrop-filter, which only Chromium renders; others keep the plain blur.
  useEffect(() => {
    const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
    const frame = requestAnimationFrame(() => setRefract(!!brands?.some((b) => b.brand === "Chromium")));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Liquid glass: light follows the cursor on glass surfaces. Mouse/trackpad only, one listener.
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(".nav,.wcard,.sc-card,.stat,.view-all,.btn,.cta-sm"); // keep in sync with globals.css
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const closeFrame = requestAnimationFrame(() => setMenuOpen(false));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => {
      cancelAnimationFrame(closeFrame);
      io.disconnect();
    };
  }, [pathname]);

  const dark = mounted ? resolvedTheme === "dark" : true;
  const cls = [
    "app",
    dark ? "dark" : "",
    ready ? "ready" : "",
    entered ? "entered" : "",
    scrolled ? "scrolled" : "",
    compact && !menuOpen ? "compact" : "",
    refract ? "refract" : "",
    menuOpen ? "menu-open" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls}>
      <div className="grain" aria-hidden="true" />
      <div className="aurora" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
      <div className="scroll-prog" aria-hidden="true">
        <span className="sp-num">0%</span>
        <span className="pbar">
          <i />
        </span>
      </div>

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <filter
          id="lg-refract"
          x="0"
          y="0"
          width="1"
          height="1"
          primitiveUnits="objectBoundingBox"
          colorInterpolationFilters="sRGB"
        >
          <feImage href={LENS_MAP} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="0.018" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="nav">
        <Link className="brand" href="/">
          <span className="dot" aria-hidden="true" />
          Dang Pham
        </Link>
        <nav
          className="nav-links"
          aria-label="Primary navigation"
          onPointerOver={moveBlob}
          onFocus={moveBlob}
          onPointerLeave={hideBlob}
          onBlur={hideBlob}
        >
          <span className="nav-blob" aria-hidden="true" />
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <ThemeSwitch />
          <Link className="cta-sm" href="/#contact">
            Let&apos;s talk
          </Link>
          <button
            className="menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>
            {n.label}
          </Link>
        ))}
        <div className="mm-foot">
          <span className="mono" style={{ fontSize: ".76rem", color: "var(--ink-2)" }}>
            Switch theme
          </span>
          <ThemeSwitch />
        </div>
      </nav>

      <main id="main" className="layer1" tabIndex={-1}>{children}</main>

      <footer className="foot">
        <div className="foot-l">
          <b>Dang Pham</b> — Graphic &amp; AI Creative Designer
        </div>
        <div className="foot-l">© {new Date().getFullYear()} · Ho Chi Minh City, Vietnam</div>
        <button
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top ↑
        </button>
      </footer>
    </div>
  );
}
