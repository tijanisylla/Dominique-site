// Public, noindex review build: placeholders instead of portraits, only the approved diploma image, no license PDFs/copies, no private details.
// Output: ./out (upload ONLY this folder). Fails if anything private or indexable slipped in.
import { rmSync, readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const r = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_PUBLIC_SITE_ENV: "preview",
    NEXT_PUBLIC_SITE_URL: "",
    NEXT_PUBLIC_SHOW_PORTRAITS: "false",
    NEXT_PUBLIC_SHOW_ILLINOIS_LSW: "true" /* supported by the IDFPR certificate (kept private) */,
    NEXT_PUBLIC_SHOW_INDIANA_LSW: "false",
    NEXT_PUBLIC_SHOW_EXPERIENCE_DATES: "false",
    NEXT_PUBLIC_RESUME_URL: "",
    NEXT_PUBLIC_USE_FIXTURES: "false",
    // Only the approved, redacted MSW diploma image is public. License copies stay off.
    NEXT_PUBLIC_DIPLOMA_COPY: "/credentials/msw-degree.jpg",
    NEXT_PUBLIC_LICENSE_COPY: "",
  },
});
if (r.status !== 0) process.exit(r.status ?? 1);

// Portrait files are copied from public/ regardless of use: strip them from the public review.
for (const f of ["portrait-about-headshot.jpg", "portrait-creative-overalls-stone-arch.jpg", "social-preview.png"]) {
  rmSync(join("out", f), { force: true });
}
writeFileSync("out/_headers", "/*\n  X-Robots-Tag: noindex, nofollow\n");

// The one image allowed in the public review: the approved, redacted MSW diploma web copy.
const ALLOWED_IMAGE = "out/credentials/msw-degree.jpg";
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const files = walk("out");
const problems = [];
for (const f of files) {
  if (/\.(pdf|webp|zip|jpe?g|png)$/i.test(f) && f.replaceAll("\\", "/") !== ALLOWED_IMAGE) problems.push(`unexpected asset: ${f}`);
  if (/\.(html|txt|xml|js|json)$/i.test(f)) {
    const t = readFileSync(f, "utf8");
    if (/\b\d{3}\.\d{6}\b|\b\d{8}[A-Z]\b|\b\d{1,2}\/\d{1,2}\/\d{4}\b|\b\d{5}-\d{4}\b/.test(t)) problems.push(`license-number, full-date or ZIP+4 pattern in ${f}`);
    if (/Aug 2021|Dec 2026|Oct 2026|Aug 2023/.test(t)) problems.push(`unapproved employment dates in ${f}`);
    if (/portrait-(about|creative)|social-preview\.png/.test(t)) problems.push(`portrait reference in ${f}`);
  }
}
const html = readFileSync("out/index.html", "utf8");
if (!/name="robots" content="noindex/.test(html)) problems.push("missing noindex meta");
if (/rel="canonical"/.test(html)) problems.push("canonical present in review build");
if (!/Disallow: \//.test(readFileSync("out/robots.txt", "utf8"))) problems.push("robots.txt does not disallow");
if (problems.length) {
  console.error("REVIEW BUILD CHECK FAILED:\n- " + problems.join("\n- "));
  process.exit(1);
}
console.log(`Review build OK: ${files.length} files in out/, noindex, no portraits, only the approved diploma image, no license PDFs/copies, no private details, no unapproved dates.`);
