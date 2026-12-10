// LOCAL-ONLY preview of the credential cards with DRAFT redacted copies, into ./out-credentials.
// Drafts live outside the project (default ~/Desktop/Dominique-private/redacted-drafts, override with
// CREDENTIAL_DRAFTS_DIR). They are copied into public/_credential-drafts for the build and removed
// afterwards. Never upload out-credentials/: Dominique has not approved these copies yet.
import { cpSync, rmSync, renameSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";

const src = process.env.CREDENTIAL_DRAFTS_DIR ?? join(homedir(), "Desktop/Dominique-private/redacted-drafts");
const target = "public/_credential-drafts";
rmSync(target, { recursive: true, force: true });
rmSync("out-credentials", { recursive: true, force: true });
if (!existsSync(src)) {
  console.error(`Drafts folder not found: ${src}`);
  process.exit(1);
}
cpSync(src, target, { recursive: true });
try {
  const r = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_SITE_ENV: "preview",
      NEXT_PUBLIC_SITE_URL: "",
      NEXT_PUBLIC_SHOW_INDIANA_LSW: "true",
      NEXT_PUBLIC_SHOW_ILLINOIS_LSW: process.env.NEXT_PUBLIC_SHOW_ILLINOIS_LSW ?? "true",
      NEXT_PUBLIC_LICENSE_COPY: "/_credential-drafts/indiana-lsw-proof-redacted-DRAFT.png",
    },
  });
  if (r.status !== 0) process.exitCode = r.status ?? 1;
  else if (existsSync("out")) renameSync("out", "out-credentials");
} finally {
  rmSync(target, { recursive: true, force: true });
}
