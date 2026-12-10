// One command for the public review deploy: build -> check -> deploy exactly out/ with --no-build -> verify live.
// Usage: npm run deploy:review
// Stops (nothing is uploaded) if out/ contains a portrait, any private/credential file, or lacks noindex config.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const SITE_ID = process.env.NETLIFY_SITE_ID || "17d2dc9a-48b0-4167-b075-2e151b858d78"; // dominique-caldwell-review (project id, not a secret)
const LIVE = "https://dominique-caldwell-review.netlify.app";
const ALLOWED_IMAGE = "out/credentials/msw-degree.jpg"; // the one approved, redacted public image
const PORTRAITS = ["portrait-about-headshot.jpg", "portrait-creative-overalls-stone-arch.jpg", "social-preview.png"];

const run = (cmd, args) => spawnSync(cmd, args, { stdio: "inherit" });
const fail = (msgs) => {
  console.error("\nDEPLOY STOPPED (nothing was uploaded):\n- " + [].concat(msgs).join("\n- "));
  process.exit(1);
};

// 1. Build + built-in checks (also strips portraits and writes _headers).
if (run("node", ["scripts/review-build.mjs"]).status !== 0) fail("build:review failed");

// 2. Independent re-check of the exact folder we are about to upload.
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const files = walk("out").map((f) => f.replaceAll("\\", "/"));
const problems = [];
for (const f of files) {
  const base = f.split("/").pop();
  if (PORTRAITS.includes(base)) problems.push(`portrait/social-preview file in export: ${f}`);
  if (/\.(pdf|webp|zip|docx?|heic|tiff?|gif|svg|jpe?g|png)$/i.test(f) && f !== ALLOWED_IMAGE) problems.push(`private or unapproved file in export: ${f}`);
  if (/(lsw|letter|licen[sc]e|diploma|resume)/i.test(base) && f !== ALLOWED_IMAGE) problems.push(`credential-looking file name in export: ${f}`);
}
const headersPath = "out/_headers";
if (!existsSync(headersPath) || !/X-Robots-Tag:\s*noindex/i.test(readFileSync(headersPath, "utf8"))) problems.push("out/_headers is missing the X-Robots-Tag noindex rule");
if (!/name="robots" content="noindex/.test(readFileSync("out/index.html", "utf8"))) problems.push("index.html is missing the noindex meta tag");
if (!/Disallow: \//.test(readFileSync("out/robots.txt", "utf8"))) problems.push("robots.txt does not disallow crawling");
if (problems.length) fail(problems);
console.log(`\nPre-deploy checks passed (${files.length} files).`);

// 3. Deploy exactly out/, without letting Netlify rebuild it (a rebuild would re-add the portraits).
const d = run("npx", ["--yes", "netlify-cli", "deploy", "--prod", "--no-build", "--dir", "out", "--site", SITE_ID, "--message", "Review build (noindex, no portraits)"]);
if (d.status !== 0) fail("netlify deploy failed");

// 4. Verify what is actually live.
const live = [];
for (const f of PORTRAITS) {
  const r = await fetch(`${LIVE}/${f}`, { redirect: "manual" });
  if (r.status === 200) live.push(`LIVE SITE SERVES ${f} (HTTP 200)`);
}
const home = await fetch(`${LIVE}/`);
if (!/noindex/i.test(home.headers.get("x-robots-tag") ?? "")) live.push("live site is missing the x-robots-tag noindex header");
if (!(await fetch(`${LIVE}/credentials/msw-degree.jpg`)).ok) live.push("diploma image is not reachable on the live site");
if (live.length) {
  console.error("\nPOST-DEPLOY CHECK FAILED:\n- " + live.join("\n- "));
  process.exit(1);
}
console.log(`\nLive and verified: ${LIVE}  (noindex header on, no portraits, diploma image reachable)`);
