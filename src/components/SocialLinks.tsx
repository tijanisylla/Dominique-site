import { config } from "@/lib/config";

/** Preview-only examples so the layout can be reviewed; clearly labeled and not links. */
const EXAMPLES = ["LinkedIn", "Instagram @niqueysqueaky", "Art portfolio or shop"];

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  const links = config.socials;
  if (links.length === 0 && config.isProduction) return null;

  return (
    <ul className={compact ? "socials socials-compact" : "socials"} aria-label="Find me online">
      {links.map((l) => (
        <li key={l.key}>
          <a
            className={l.primary ? "social social-primary" : "social"}
            href={l.url}
            rel="me noopener noreferrer"
            target="_blank"
          >
            {l.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
      {links.length === 0 &&
        EXAMPLES.map((label) => (
          <li key={label}>
            <span className="social social-example">
              {label} <em>example, not configured</em>
            </span>
          </li>
        ))}
    </ul>
  );
}
