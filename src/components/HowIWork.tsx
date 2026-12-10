"use client";

import { useEffect, useRef, useState } from "react";
import type { WorkMode } from "@/content/site";

/**
 * Three "prints" with a shared description panel on desktop (≥56rem). On mobile every description
 * is visible under its print. All descriptions are always in the rendered HTML; without JS (see the
 * <noscript> style in page.tsx) every panel is shown and nothing depends on scripting.
 */
export function HowIWork({ modes }: { modes: WorkMode[] }) {
  const [active, setActive] = useState(0); // In Schools open by default
  const [desktop, setDesktop] = useState(false);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 56rem)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = modes.length - 1;
    let n = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = i === last ? 0 : i + 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = i === 0 ? last : i - 1;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = last;
    if (n >= 0) {
      e.preventDefault();
      setActive(n);
      btns.current[n]?.focus();
    }
  };

  return (
    <div className="hiw-grid">
      {modes.flatMap((m, i) => {
        const isActive = i === active;
        return [
          <button
            key={`b-${m.id}`}
            ref={(el) => {
              btns.current[i] = el;
            }}
            type="button"
            id={`hiw-card-${m.id}`}
            className={`wall-print print-${m.id}${isActive ? " is-active" : ""}`}
            style={{ ["--col" as string]: i + 1 }}
            aria-expanded={desktop ? isActive : true}
            aria-controls={`hiw-panel-${m.id}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="print-art" aria-hidden="true">
              <i className="a" />
              <i className="b" />
              <i className="c" />
            </span>
            <span className="print-label">
              <span className="print-no" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {m.title}
            </span>
          </button>,
          <div
            key={`p-${m.id}`}
            id={`hiw-panel-${m.id}`}
            className="hiw-panel"
            role="region"
            aria-labelledby={`hiw-card-${m.id}`}
            data-active={isActive}
          >
            <h3 className="hiw-panel-title">{m.title}</h3>
            <p>{m.body}</p>
          </div>,
        ];
      })}
    </div>
  );
}
