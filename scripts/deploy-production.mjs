// Production deploy: build (indexable) -> inspect out/ -> upload exactly out/ with --no-build -> verify live.
// Usage: npm run deploy:production
// Stops before uploading if out/ holds any private file or is not an indexable production export.
import { rmSync, readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const SITE_ID = process.env.NETLIFY_SITE_ID || "17d2dc9a-48b0-4167-b075-2e151b858d78";
const URL_ = "https://dominique-caldwell-review.netlify.app";
// Public images allowed in the export (everything else image-like fails the inspection).
const ALLOWED = new Set([
  "out/portrait-about-headshot.jpg",
  "out/portrait-creative-overalls-stone-arch.jpg",
  "out/social-preview.png",
  "out/credentials/msw-degree.jpg",
]);
const run = (c, a, env) => spawnSync(c, a, { stdio: "inherit", env: { ...process.env, ...env } });
const fail = (m) => {
  console.error("\nDEPLOY STOPPED (nothing was uploaded):\n- " + [].concat(m).join("\n- "));
  process.exit(1);
};

rmSync("out", { recursive: true, force: true });
const b = run("npx", ["next", "build"], {
  NEXT_PUBLIC_SITE_ENV: "production",
  NEXT_PUBLIC_SITE_URL: URL_,
  NEXT_PUBLIC_SHOW_PORTRAITS: "true",
  NEXT_PUBLIC_USE_FIXTURES: "false",
  NEXT_PUBLIC_SHOW_ILLINOIS_LSW: "true",
  NEXT_PUBLIC_INSTAGRAM_URL: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/niqueysqueaky/",
  NEXT_PUBLIC_DIPLOMA_COPY: "/credentials/msw-degree.jpg",
});
if (b.status !== 0) fail("production build failed");

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const files = walk("out").map((f) => f.replaceAll("\\", "/"));
const problems = [];
for (const f of files) {
  const base = f.split("/").pop();
  if (/\.(pdf|webp|zip|docx?|heic|tiff?|gif|svg|jpe?g|png)$/i.test(f) && !ALLOWED.has(f)) problems.push(`unexpected file: ${f}`);
  if (/(lsw|letter|licen[sc]e|resume|private|diploma)/i.test(base) && !ALLOWED.has(f)) problems.push(`private-looking file name: ${f}`);
  if (/\.(html|txt|xml|js|json)$/i.test(f)) {
    const t = readFileSync(f, "utf8");
    if (/\b\d{3}\.\d{6}\b|\b\d{8}[A-Z]\b|\b\d{1,2}\/\d{1,2}\/\d{4}\b|\b\d{5}-\d{4}\b/.test(t)) problems.push(`license-number/full-date/ZIP+4 pattern in ${f}`);
    if (/Aug 2021|Dec 2026|Oct 2026|Aug 2023/.test(t)) problems.push(`unapproved employment dates in ${f}`);
  }
}
for (const f of ALLOWED) if (!existsSync(f)) problems.push(`missing expected public file: ${f}`);
const html = readFileSync("out/index.html", "utf8");
if (/name="robots" content="[^"]*noindex/.test(html)) problems.push("index.html is noindex");
if (!html.includes(`rel="canonical" href="${URL_}`)) problems.push("canonical URL missing or wrong");
if (!html.includes(`${URL_}/social-preview.png`)) problems.push("og:image is not the absolute social-preview URL");
if (existsSync("out/_headers")) problems.push("out/_headers exists (review noindex rule must not ship)");
if (/Disallow: \/\s*$/m.test(readFileSync("out/robots.txt", "utf8"))) problems.push("robots.txt blocks crawling");
if (!readFileSync("out/sitemap.xml", "utf8").includes(URL_)) problems.push("sitemap.xml has no production URL");
if (/placeholder|Provisional|Preview opens/i.test(html)) problems.push("preview placeholder wording in HTML");
if (problems.length) fail(problems);
console.log(`\nInspection passed (${files.length} files, ${ALLOWED.size} public images).`);

const d = run("npx", ["--yes", "netlify-cli", "deploy", "--prod", "--no-build", "--dir", "out", "--site", SITE_ID, "--message", "Production: full portfolio"]);
if (d.status !== 0) fail("netlify deploy failed");

const live = [];
for (const f of ["portrait-about-headshot.jpg", "portrait-creative-overalls-stone-arch.jpg", "social-preview.png", "credentials/msw-degree.jpg"]) {
  if (!(await fetch(`${URL_}/${f}`)).ok) live.push(`${f} not reachable`);
}
const home = await fetch(`${URL_}/`);
if (/noindex/i.test(home.headers.get("x-robots-tag") ?? "")) live.push("live site still sends noindex header");
if (live.length) {
  console.error("\nPOST-DEPLOY CHECK FAILED:\n- " + live.join("\n- "));
  process.exit(1);
}
console.log(`\nLive: ${URL_}`);
