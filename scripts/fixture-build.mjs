// Builds a preview export WITH local fixture artwork into ./out-fixtures.
// Fixtures are copied into public/_fixtures for the build and removed afterwards, so they never
// live in public/ or in a normal/production ./out. Run `npm run build` afterwards to refresh ./out.
import { cpSync, rmSync, renameSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const target = "public/_fixtures";
rmSync(target, { recursive: true, force: true });
rmSync("out-fixtures", { recursive: true, force: true });
cpSync("fixtures/art", target, { recursive: true });
try {
  const r = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_SITE_ENV: "preview", NEXT_PUBLIC_USE_FIXTURES: "true" },
  });
  if (r.status !== 0) process.exitCode = r.status ?? 1;
  else if (existsSync("out")) renameSync("out", "out-fixtures");
} finally {
  rmSync(target, { recursive: true, force: true });
}
