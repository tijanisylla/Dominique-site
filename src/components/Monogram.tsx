/**
 * DC monogram in a rounded arch that echoes the About portrait frame.
 * Decorative: the visible "Dominique Caldwell" text next to it carries the name.
 * The letters use the site's editorial serif (--font-display); the favicon uses a bolder, path-only version.
 */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`monogram ${className}`.trim()}
      viewBox="0 0 48 60"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 24A24 24 0 0 1 48 24V56a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4Z" fill="var(--plum)" />
      <path
        d="M3 24.5A21 21 0 0 1 45 24.5V55.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"
        fill="none"
        stroke="var(--blush)"
        strokeWidth="1"
        opacity=".7"
      />
      <text
        x="24"
        y="40"
        textAnchor="middle"
        fill="var(--ivory)"
        style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 21, letterSpacing: "-0.04em" }}
      >
        DC
      </text>
      <path d="M19.5 49.5h9" stroke="var(--blush)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
