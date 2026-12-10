"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "View" button plus a native <dialog> preview for an approved, redacted web copy.
 * Escape closes, the dialog traps focus, and focus returns to the button on close.
 */
export function DocViewer({
  label,
  src,
  alt,
  caption,
  thumb = false,
}: {
  label: string;
  src: string;
  alt: string;
  caption: string;
  /** Show a small thumbnail of the approved copy (mouse shortcut; the labelled button is the accessible control). */
  thumb?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (d && open && !d.open) d.showModal();
  }, [open]);

  return (
    <div className={thumb ? "doc-wrap doc-wrap-thumb" : "doc-wrap"}>
      {thumb && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="doc-thumb" src={src} alt="" loading="lazy" decoding="async" onClick={() => setOpen(true)} />
      )}
      <button ref={opener} type="button" className="btn btn-ghost doc-btn" onClick={() => setOpen(true)}>
        {label}
      </button>
      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label={caption}
        onClose={() => {
          setOpen(false);
          opener.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {open && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} decoding="async" />
            <figcaption>{caption}</figcaption>
          </figure>
        )}
        <div className="viewer-controls">
          <button type="button" onClick={() => dialogRef.current?.close()} autoFocus>
            Close
          </button>
        </div>
      </dialog>
    </div>
  );
}
