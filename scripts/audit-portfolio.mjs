import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dataFiles = [
  "src/data/portfolio-refresh.ts",
  "src/data/portfolio-page1-extra.ts",
  "src/data/portfolio-legacy-extra.ts",
];

const read = (path) => readFileSync(join(root, path), "utf8");
const hrefPattern = /href:\s*"(https:\/\/dribbble\.com\/shots\/[^"]+)"/g;
const imagePattern = /image:\s*"(https:\/\/cdn\.dribbble\.com\/[^"]+)"/g;

const hrefs = dataFiles.flatMap((path) => [...read(path).matchAll(hrefPattern)].map((m) => m[1]));
const images = dataFiles.flatMap((path) => [...read(path).matchAll(imagePattern)].map((m) => m[1]));
const uniqueHrefs = new Set(hrefs);
const uniqueImages = new Set(images);

const config = read("src/data/portfolio-refresh.ts");
const layout = read("src/app/layout.tsx");
const home = read("src/app/page.tsx");
const appShell = read("src/components/app-shell.tsx");
const expectedMatch = config.match(/dribbbleShotCount:\s*(\d+)/);
const expected = expectedMatch ? Number(expectedMatch[1]) : NaN;

// Canonical positioning, set by the Graphic & AI Creative Designer repositioning (9f9ac1c).
const canonicalTitle = "Graphic & AI Creative Designer";

const errors = [];
if (!Number.isInteger(expected)) errors.push("Could not read portfolioEvidence.dribbbleShotCount");
if (hrefs.length !== expected) errors.push(`Expected ${expected} Dribbble shot links, found ${hrefs.length}`);
if (uniqueHrefs.size !== hrefs.length) errors.push(`Duplicate Dribbble shot links found: ${hrefs.length - uniqueHrefs.size}`);
if (images.length !== expected) errors.push(`Expected ${expected} Dribbble thumbnails, found ${images.length}`);
if (uniqueImages.size !== images.length) errors.push(`Duplicate Dribbble thumbnails found: ${images.length - uniqueImages.size}`);

if (!config.includes(`title: "${canonicalTitle}"`)) {
  errors.push(`Canonical ${canonicalTitle} title is missing from site config`);
}
if (!config.includes("linkedin: \"https://linkedin.com/in/pnhd\"")) {
  errors.push("Verified LinkedIn link is missing from site config");
}
if (!layout.includes("siteConfig.links.linkedin")) errors.push("LinkedIn is missing from Person JSON-LD");
if (!home.includes("siteConfig.links.linkedin")) errors.push("LinkedIn is missing from contact discovery");
if (appShell.includes("Visual / Digital Designer")) errors.push("Stale generic footer identity remains");

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const srcFiles = walk(join(root, "src")).filter((path) => /\.(ts|tsx|css)$/.test(path));
const srcText = srcFiles.map((path) => readFileSync(path, "utf8")).join("\n");
const srcLower = srcText.toLowerCase();

for (const forbidden of [
  "ui8",
  "nova-ui-kit",
  "meditation-app",
  "analytics-dashboard",
  "3d-landing-page",
]) {
  if (srcLower.includes(forbidden)) errors.push(`Forbidden stale portfolio token found in src: ${forbidden}`);
}

if (srcText.includes("drive.usercontent.google.com")) {
  errors.push("Portfolio src must not depend on temporary Google Drive media URLs");
}

if (existsSync(join(root, "src/app/work/[slug]/page.tsx"))) {
  errors.push("Placeholder case-study route still exists");
}

const requiredCases = [
  ["src/app/projects/northstar-revops/page.tsx", "/projects/northstar-revops", "/projects/northstar-revops.svg"],
  ["src/app/projects/returnflow-ops/page.tsx", "/projects/returnflow-ops", "/projects/returnflow-ops.svg"],
  ["src/app/projects/adforge-creative-ops/page.tsx", "/projects/adforge-creative-ops", "/projects/adforge-creative-ops.svg"],
  ["src/app/projects/thien-kim/page.tsx", "/projects/thien-kim", "/projects/thien-kim-collage.webp"],
  ["src/app/projects/nexus-ui-kit/page.tsx", "/projects/nexus-ui-kit", "/projects/nexus-ui-kit/overview-dark.jpg"],
  ["src/app/projects/helix-crypto-ui-kit/page.tsx", "/projects/helix-crypto-ui-kit", "/projects/helix-crypto-ui-kit/trading-terminal.jpg"],
];
const illustrationRoute = "/illustration-portfolio";

for (const [path, , localMedia] of requiredCases) {
  if (!existsSync(join(root, path))) {
    errors.push(`Required project case study missing: ${path}`);
    continue;
  }
  if (!read(path).includes(localMedia)) {
    errors.push(`Case study does not use its local project media: ${path}`);
  }
  const mediaFile = join(root, "public", localMedia.slice(1));
  if (!existsSync(mediaFile)) errors.push(`Required project media missing: ${localMedia}`);
}

const thienKimPage = read("src/app/projects/thien-kim/page.tsx");
const thienKimMedia = [
  "/projects/thien-kim/look-floral.webp",
  "/projects/thien-kim/look-white-denim.webp",
  "/projects/thien-kim/look-casual-street.webp",
  "/projects/thien-kim/look-pink.webp",
  "/projects/thien-kim/look-strawberry.webp",
  "/projects/thien-kim/look-devil.webp",
  "/projects/thien-kim/look-blue-street.webp",
  "/projects/thien-kim/look-blue-home.webp",
  "/projects/thien-kim/video-green-poster.webp",
  "/projects/thien-kim/video-lookbook-poster.webp",
  "/projects/thien-kim/video-grey-knit-poster.webp",
  "/projects/thien-kim/video-qipao-poster.webp",
  "/projects/thien-kim/video-green.mp4",
  "/projects/thien-kim/video-lookbook.mp4",
  "/projects/thien-kim/video-grey-knit.mp4",
  "/projects/thien-kim/video-qipao.mp4",
];

for (const mediaPath of thienKimMedia) {
  const file = join(root, "public", mediaPath.slice(1));
  if (!existsSync(file)) errors.push(`Thiên Kim media file missing: ${mediaPath}`);
  if (!thienKimPage.includes(mediaPath)) errors.push(`Thiên Kim page does not reference media: ${mediaPath}`);
}

const videoSourceCount = (thienKimPage.match(/<source src=\{video\.src\} type="video\/mp4" \/>/g) || []).length;
if (videoSourceCount !== 1 || !thienKimPage.includes("const videos = [")) {
  errors.push("Thiên Kim inline video gallery structure is missing");
}
if ((thienKimPage.match(/src: "\/projects\/thien-kim\/video-[^"]+\.mp4"/g) || []).length !== 4) {
  errors.push("Thiên Kim must expose exactly four local project videos");
}

const projects = read("src/data/independent-projects.ts");
if (!projects.includes("https://www.tiktok.com/@tieu.thienkim")) {
  errors.push("Thiên Kim TikTok output link missing");
}
for (const token of [
  "title: \"Nexus UI Kit\"",
  "Self-directed project · UI system / design system",
  "https://github.com/PNHD/nexus-ui-kit",
  "caseHref: \"/projects/nexus-ui-kit\"",
]) {
  if (!projects.includes(token)) errors.push(`Nexus independent-project reference missing: ${token}`);
}
for (const [, caseHref] of requiredCases) {
  if (!projects.includes(`caseHref: "${caseHref}"`)) {
    errors.push(`Independent project case-study link missing: ${caseHref}`);
  }
}

const thumbPattern = /thumbnail:\s*"([^"]+)"/g;
// Count only the independentProjects array; client cases (lazadaCase) share the file.
const independentList = projects.slice(projects.indexOf("export const independentProjects"));
const independentThumbs = [...independentList.matchAll(thumbPattern)].map((m) => m[1]);
if (independentThumbs.length !== requiredCases.length) {
  errors.push(`Expected ${requiredCases.length} independent-project thumbnails, found ${independentThumbs.length}`);
}
const projectThumbs = [...projects.matchAll(thumbPattern)].map((m) => m[1]);
if (new Set(projectThumbs).size !== projectThumbs.length) {
  errors.push("Independent-project thumbnails must be unique");
}
for (const thumb of projectThumbs) {
  if (!thumb.startsWith("/")) {
    errors.push(`Independent-project thumbnail must be a local public asset: ${thumb}`);
    continue;
  }
  const file = join(root, "public", thumb.slice(1));
  if (!existsSync(file)) errors.push(`Independent-project thumbnail file missing: ${thumb}`);
}

const sitemap = read("src/app/sitemap.ts");
for (const [, caseHref] of requiredCases) {
  if (!sitemap.includes(caseHref)) errors.push(`Sitemap missing case-study route: ${caseHref}`);
}
// sitemap.ts builds top-level routes from bare slugs, so match without the leading slash.
if (!sitemap.includes(`"${illustrationRoute.slice(1)}"`)) {
  errors.push(`Sitemap missing illustration route: ${illustrationRoute}`);
}

if (!existsSync(join(root, "src/app/illustration-portfolio/page.tsx"))) {
  errors.push("Illustration portfolio route is missing");
}
if (!home.includes(illustrationRoute)) {
  errors.push("Homepage Soft Systems link is missing");
}
if (!read("src/app/work/page.tsx").includes(illustrationRoute)) {
  errors.push("Work archive Soft Systems link is missing");
}
if (srcText.includes("3 independent case studies")) {
  errors.push("Stale hard-coded independent-project count remains");
}
if (/\b\d+ (independent )?case studies/.test(read("src/app/work/page.tsx"))) {
  errors.push("Work archive independent-project count is not derived from data");
}
for (const token of ["Nexus UI Kit", "Thiên Kim"]) {
  if (!home.includes(token)) errors.push(`Homepage recruiter focus missing: ${token}`);
}
for (const path of [
  "src/app/projects/northstar-revops/page.tsx",
  "src/app/projects/returnflow-ops/page.tsx",
  "src/app/projects/adforge-creative-ops/page.tsx",
  "src/app/projects/nexus-ui-kit/page.tsx",
]) {
  if (!read(path).includes("facts={[")) errors.push(`Case-scan facts missing: ${path}`);
}

const llmsPath = join(root, "public/llms.txt");
if (!existsSync(llmsPath)) {
  errors.push("public/llms.txt is missing");
} else {
  const llms = readFileSync(llmsPath, "utf8");
  const llmsLower = llms.toLowerCase();
  for (const stale of ["nova-ui-kit", "meditation-app", "analytics-dashboard", "3d-landing-page"]) {
    if (llmsLower.includes(stale)) errors.push(`Stale llms.txt token found: ${stale}`);
  }
  if (!llms.includes(`# Dang Pham — ${canonicalTitle}`)) {
    errors.push("llms.txt positioning is not aligned with the current portfolio");
  }
  for (const [, caseHref] of requiredCases) {
    if (!llms.includes(caseHref)) errors.push(`llms.txt missing case-study route: ${caseHref}`);
  }
  if (!llms.includes("https://linkedin.com/in/pnhd")) errors.push("llms.txt LinkedIn link missing");
  if (!llms.includes(illustrationRoute)) errors.push(`llms.txt missing illustration route: ${illustrationRoute}`);
}

if (errors.length) {
  console.error("Portfolio audit FAILED");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Portfolio audit PASS");
console.log(`- ${hrefs.length}/${expected} Dribbble shots mapped`);
console.log(`- ${uniqueHrefs.size} unique shot URLs`);
console.log(`- ${uniqueImages.size} unique Dribbble thumbnails`);
console.log(`- ${independentThumbs.length} independent projects (+ client cases) have unique local thumbnails`);
console.log(`- ${requiredCases.length} sales-facing project case-study routes present and media-backed`);
console.log("- Nexus project references, local media, sitemap and llms.txt are present");
console.log("- Soft Systems homepage/work links and sitemap/llms.txt entries are present");
console.log(`- ${thienKimMedia.length} local Thiên Kim gallery/video assets verified`);
console.log("- exactly four Thiên Kim project videos are wired into the case study");
console.log("- sitemap and llms.txt include every sales-facing case-study route");
console.log(`- public agent metadata is aligned with current ${canonicalTitle} positioning`);
console.log("- recruiter positioning, LinkedIn discovery and case-scan facts are present");
console.log("- Thiên Kim TikTok output link present");
console.log("- stale placeholder case-study tokens absent from checked surfaces");
console.log("- independent-project count is data-derived with no stale hard-coded count");
