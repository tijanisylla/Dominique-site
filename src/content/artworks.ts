/**
 * Typed artwork collection. Add only approved pieces and only details Dominique supplied.
 * Example entry (uncomment and edit after approval):
 *
 * {
 *   id: "piece-one",
 *   title: "Title",
 *   medium: "Medium",
 *   year: 2024,
 *   alt: "Describe what is visible in the piece.",
 *   image: { src: "/art/piece-one.jpg", width: 1600, height: 2000 },
 *   note: "Optional artist note, in her words.",
 *   featured: true,
 * }
 */
/** False for public review builds: portraits and the social preview are replaced by placeholders. */
const SHOW_PORTRAITS = process.env.NEXT_PUBLIC_SHOW_PORTRAITS !== "false";

export interface Artwork {
  id: string;
  title: string;
  medium: string;
  year: number;
  /** Descriptive alt text for the artwork. */
  alt: string;
  /** Real pixel size of the file so the aspect ratio is preserved with no layout shift. */
  image: { src: string; width: number; height: number };
  note?: string;
  /** Exactly one piece may be featured in the hero. */
  featured?: boolean;
}

/**
 * Preview-only test pieces (NEXT_PUBLIC_USE_FIXTURES=true, via `npm run build:fixtures`).
 * They are not real artwork and cannot be enabled in a production build.
 */
const fixtureArtworks: Artwork[] = [
  { id: "fx-lead", title: "Fixture: Lead", medium: "Test image", year: 2024, featured: true,
    alt: "Test image: a gold sun over a teal field and a red hill.",
    image: { src: "/_fixtures/lead.svg", width: 1200, height: 1500 },
    note: "Local test fixture, not Dominique's work." },
  { id: "fx-one", title: "Fixture: Square", medium: "Test image", year: 2024,
    alt: "Test image: lilac square with overlapping plum and rose panels.",
    image: { src: "/_fixtures/side-one.svg", width: 1000, height: 1000 } },
  { id: "fx-two", title: "Fixture: Landscape", medium: "Test image", year: 2024,
    alt: "Test image: green rolling hills on an ivory ground.",
    image: { src: "/_fixtures/side-two.svg", width: 1500, height: 1200 } },
  { id: "fx-three", title: "Fixture: Wide", medium: "Test image", year: 2024,
    alt: "Test image: a gold ring around a coral circle on navy.",
    image: { src: "/_fixtures/extra.svg", width: 1800, height: 1200 } },
];

export const artworks: Artwork[] =
  process.env.NEXT_PUBLIC_USE_FIXTURES === "true" && process.env.NEXT_PUBLIC_SITE_ENV !== "production"
    ? fixtureArtworks
    : [];

/** Editorial gallery shows one lead + two supporting pieces; placeholders fill to this count in preview. */
export const GALLERY_SLOTS = 3;

/** Reserved dimensions for the hero frame placeholder (4:5). Replace with the piece's ratio. */
export const FEATURED_PLACEHOLDER = { width: 4, height: 5 };

/** Social preview image (1200x630). Set after approval, e.g. "/social-preview.png". */
export const socialPreview: { src: string; alt: string } | null = !SHOW_PORTRAITS ? null : {
  src: "/social-preview.png", // DRAFT built from the smiling portrait; regenerate after approval
  alt: "Dominique Caldwell, MSW, LSW, Chicago licensed social worker and artist, smiling in a professional headshot.",
};

export interface Portrait {
  src: string;
  width: number;
  height: number;
  /** Descriptive alt text. */
  alt: string;
  /** Approved crop focus as CSS object-position, e.g. "50% 25%". Only crops the frame, never the file. */
  focus?: string;
  /** Face (or subject) position in the photo, in %, to centre in the frame. Use with `zoom`. */
  center?: { x: number; y: number };
  /** Zoom (≥1) applied around `center`; needs enough zoom for the point to reach the middle. */
  zoom?: number;
}

/**
 * About portrait: warm, smiling photo (Dominique's first choice, pending original + approval).
 * e.g. { src: "/portrait-about.jpg", width: 1200, height: 1500, alt: "...", focus: "50% 30%" }.
 * Also supplies the JSON-LD Person image.
 */
export const aboutPortrait: Portrait | null = !SHOW_PORTRAITS ? null : {
  src: "/portrait-about-headshot.jpg",
  width: 828,
  height: 559,
  alt: "Dominique Caldwell smiling in a professional headshot against a teal background, wearing a dark floral top.",
  center: { x: 49, y: 48 }, // face centred in the portrait arch (landscape photo, cover-cropped)
  zoom: 1.12,
};
// Alternate (not shipped): alternates/portrait-about-smiling-city.jpg, 544×675, same arch crop at
// center { x: 59, y: 42 }, zoom 1.3. Move it into public/ and update this entry to switch.

/**
 * Creative portrait (overalls and hat under the stone arch, pending original + approval).
 * It is the main hero image, with the reveal, until an approved artwork is featured; after that it
 * becomes the small offset frame. e.g. "/portrait-creative.jpg". Never use it in the gallery.
 */
export const creativePortrait: Portrait | null = !SHOW_PORTRAITS ? null : {
  src: "/portrait-creative-overalls-stone-arch.jpg",
  width: 544,
  height: 689,
  alt: "Dominique Caldwell smiling in blue denim overalls, a white top and a white cowboy hat, with braids over her shoulders and her hands behind her head, standing in front of a dark wooden door set in a stone arch.",
  focus: "50% 22%", // used only when the photo sits in the small offset frame
};
