"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Artwork } from "@/content/artworks";

/** Placeholder aspect ratios per slot (lead, side, side, extras) so previews feel editorial. */
const PH_RATIOS = ["4 / 5", "1 / 1", "5 / 4"];

type Slot = { kind: "art"; art: Artwork; index: number } | { kind: "ph"; n: number };

/**
 * Editorial gallery: slot 0 is the large lead, slots 1–2 sit beside it on desktop, any further
 * pieces flow in a row below. Images keep their own proportions. Client-only for the viewer:
 * native <dialog> traps focus and handles Escape; we add arrow keys and focus restoration.
 */
export function Gallery({ items, placeholders }: { items: Artwork[]; placeholders: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const slots: Slot[] = [
    ...items.map((art, index) => ({ kind: "art" as const, art, index })),
    ...Array.from({ length: placeholders }, (_, n) => ({ kind: "ph" as const, n: items.length + n })),
  ];
  const lead = slots[0];
  const side = slots.slice(1, 3);
  const more = slots.slice(3);

  const close = useCallback(() => dialogRef.current?.close(), []);

  useEffect(() => {
    const d = dialogRef.current;
    if (d && open !== null && !d.open) d.showModal();
  }, [open]);

  const onClosed = () => {
    setOpen(null);
    returnFocus.current?.focus();
  };

  const step = (dir: 1 | -1) =>
    setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));

  const current = open !== null ? items[open] : null;

  const renderSlot = (slot: Slot, role: "lead" | "side" | "more") => {
    if (slot.kind === "ph") {
      return (
        <figure className={`piece piece-${role}`}>
          <div
            className="ph"
            aria-hidden="true"
            style={{ aspectRatio: PH_RATIOS[slot.n] ?? "1 / 1" }}
          />
          <figcaption>
            <strong>Artwork placeholder</strong>
            <span>Provisional, awaiting an approved piece</span>
          </figcaption>
        </figure>
      );
    }
    const a = slot.art;
    return (
      <figure className={`piece piece-${role}`}>
        <button
          type="button"
          className="piece-btn"
          aria-label={`View larger: ${a.title}`}
          onClick={(e) => {
            returnFocus.current = e.currentTarget;
            setOpen(slot.index);
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={a.image.src}
            alt={a.alt}
            width={a.image.width}
            height={a.image.height}
            loading="lazy"
            decoding="async"
          />
        </button>
        <figcaption>
          <strong>{a.title}</strong>
          <span>
            {a.medium}, {a.year}
          </span>
          {a.note ? <em>{a.note}</em> : null}
        </figcaption>
      </figure>
    );
  };

  return (
    <>
      <div className="editorial">
        {lead && <div className="editorial-lead">{renderSlot(lead, "lead")}</div>}
        {side.length > 0 && (
          <div className="editorial-side">
            {side.map((s, i) => (
              <div key={i}>{renderSlot(s, "side")}</div>
            ))}
          </div>
        )}
      </div>
      {more.length > 0 && (
        <div className="editorial-more">
          {more.map((s, i) => (
            <div key={i}>{renderSlot(s, "more")}</div>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label={current ? `Artwork viewer: ${current.title}` : "Artwork viewer"}
        onClose={onClosed}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.image.src}
              alt={current.alt}
              width={current.image.width}
              height={current.image.height}
            />
            <figcaption>
              <strong>{current.title}</strong> · {current.medium}, {current.year}
              {current.note ? <p>{current.note}</p> : null}
            </figcaption>
          </figure>
        )}
        <div className="viewer-controls">
          {items.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" onClick={() => step(1)}>
                Next
              </button>
            </>
          )}
          <button type="button" onClick={close} autoFocus>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
