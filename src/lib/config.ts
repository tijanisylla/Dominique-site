/**
 * Single place for deploy-time configuration. Values come from NEXT_PUBLIC_* env vars
 * (inlined at build time for the static export). See .env.example and README.
 */
const clean = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

const env = process.env.NEXT_PUBLIC_SITE_ENV === "production" ? "production" : "preview";
export const isProduction = env === "production";

const rawUrl = clean(process.env.NEXT_PUBLIC_SITE_URL);
let siteUrl: string | undefined;
if (rawUrl) {
  const u = new URL(rawUrl);
  siteUrl = u.origin;
}

if (isProduction) {
  if (!siteUrl || !siteUrl.startsWith("https://")) {
    throw new Error(
      "Production build requires NEXT_PUBLIC_SITE_URL to be a canonical https:// origin.",
    );
  }
}

/** Accept only absolute https URLs; anything else is ignored (with a build warning). */
/** Site-relative image path only (e.g. "/credentials/x.jpg"); anything else is ignored. */
function localPath(v: string | undefined): string | undefined {
  const t = v?.trim();
  return t && /^\/[\w./-]+\.(jpe?g|png|webp)$/i.test(t) && !t.includes("..") ? t : undefined;
}

function httpsUrl(name: string, v: string | undefined): string | undefined {
  const s = clean(v);
  if (!s) return undefined;
  try {
    const u = new URL(s);
    if (u.protocol === "https:") return u.toString();
  } catch {
    /* fall through */
  }
  console.warn(`[config] ${name} ignored: must be an absolute https:// URL.`);
  return undefined;
}

export interface SocialLink {
  key: string;
  label: string;
  url: string;
  primary?: boolean;
}

function buildSocials(): SocialLink[] {
  const out: SocialLink[] = [];
  const li = httpsUrl("NEXT_PUBLIC_LINKEDIN_URL", process.env.NEXT_PUBLIC_LINKEDIN_URL);
  if (li) out.push({ key: "linkedin", label: "LinkedIn", url: li, primary: true });
  const ig = httpsUrl("NEXT_PUBLIC_INSTAGRAM_URL", process.env.NEXT_PUBLIC_INSTAGRAM_URL);
  if (ig) {
    const handle = new URL(ig).pathname.split("/").filter(Boolean)[0];
    out.push({ key: "instagram", label: handle ? `Instagram @${handle}` : "Instagram", url: ig });
  }
  const art = httpsUrl("NEXT_PUBLIC_ART_URL", process.env.NEXT_PUBLIC_ART_URL);
  if (art)
    out.push({
      key: "art",
      label: clean(process.env.NEXT_PUBLIC_ART_LABEL) ?? "Art portfolio",
      url: art,
    });
  // "Label|https://url,Label 2|https://url2"
  for (const [i, part] of (clean(process.env.NEXT_PUBLIC_OTHER_LINKS) ?? "").split(",").entries()) {
    const [label, url] = part.split("|").map((x) => x.trim());
    const ok = label && httpsUrl("NEXT_PUBLIC_OTHER_LINKS", url);
    if (ok) out.push({ key: `other-${i}`, label, url: ok });
  }
  return out;
}

const useFixtures = process.env.NEXT_PUBLIC_USE_FIXTURES === "true";
if (useFixtures && isProduction) {
  throw new Error("NEXT_PUBLIC_USE_FIXTURES must never be enabled in a production build.");
}

export const config = {
  env,
  isProduction,
  /** Canonical origin, only set when configured. Preview builds ignore it for canonical/sitemap. */
  siteUrl: isProduction ? siteUrl : undefined,
  contactEmail: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Public phone, only if Dominique explicitly approves publishing it. */
  contactPhone: clean(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  resumeUrl: clean(process.env.NEXT_PUBLIC_RESUME_URL),
  socials: buildSocials(),
  /** Illinois LSW is supported by the IDFPR certificate, so it shows unless explicitly set to "false". */
  showIllinoisLsw: process.env.NEXT_PUBLIC_SHOW_ILLINOIS_LSW !== "false",
  /** Employment and assignment dates stay hidden until Dominique approves publishing them. */
  showExperienceDates: process.env.NEXT_PUBLIC_SHOW_EXPERIENCE_DATES === "true",
  /** False for public review builds: portraits fall back to placeholders. */
  showPortraits: process.env.NEXT_PUBLIC_SHOW_PORTRAITS !== "false",
  /** Only true when Dominique approves Indiana LSW for public display. */
  showIndianaLsw: process.env.NEXT_PUBLIC_SHOW_INDIANA_LSW === "true",
  /**
   * Redacted, approved web copies for the credential viewers (site-relative path such as
   * "/credentials/msw-diploma.jpg"). Leave unset until Dominique approves each copy; the
   * "View" buttons only render when a path is set. Never point these at an original.
   */
  diplomaCopy: localPath(process.env.NEXT_PUBLIC_DIPLOMA_COPY),
  licenseCopy: localPath(process.env.NEXT_PUBLIC_LICENSE_COPY),
  /** Preview-only local test artwork. */
  useFixtures,
  sameAs: (clean(process.env.NEXT_PUBLIC_SAME_AS) ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
};

export function absoluteUrl(path: string): string | undefined {
  return config.siteUrl ? new URL(path, config.siteUrl + "/").toString() : undefined;
}
