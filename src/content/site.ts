/** Editable site copy. Only facts supplied by Dominique's brief live here. */
export const site = {
  name: "Dominique Caldwell, MSW, LSW",
  personName: "Dominique Caldwell",
  jobTitle: "Licensed Social Worker",
  location: "Chicago, Illinois",
  title: "Dominique Caldwell, MSW, LSW | Chicago Licensed Social Worker",
  descriptionBase:
    "Dominique Caldwell, MSW, LSW is a Chicago licensed social worker focused on youth mental health, school-based therapy, and care coordination.",
  descriptionArt: " Browse her selected artwork.",
  tagline: "Chicago licensed social worker and artist.",
  ctaLabel: "Contact for hiring inquiries",
  resumeLabel: "View résumé",
  downloadLabel: "Download résumé",
};

/**
 * About copy. Third person and drawn only from supplied facts until Dominique
 * provides (or approves) first-person language. TODO(dominique): replace.
 */
export const about = {
  paragraphs: [
    "Dominique is a Licensed Social Worker based in Chicago, Illinois. Her work centers on school-based therapy for youth ages 11–18, family support, and care coordination.",
    "Her practice includes behavioral health assessment, treatment planning, and individual telehealth. She is also an artist.",
  ],
  focus: [
    "School-based therapy for youth ages 11–18",
    "Family support",
    "Care coordination",
    "Behavioral health assessment",
    "Treatment planning",
    "Individual telehealth",
  ],
};

export interface Assignment {
  label: string;
  /** Optional public dates for this assignment only. Never merged into the employment dates. */
  dates?: string;
}

export interface Role {
  org: string;
  place: string;
  title: string;
  /** Employment dates. Shown only when NEXT_PUBLIC_SHOW_EXPERIENCE_DATES=true (Dominique approves). */
  dates?: string;
  /** Distinct assignments inside the role, each with its own dates, kept separate from `dates`. */
  assignments?: Assignment[];
  points: string[];
}

/**
 * Duties come from Dominique's updated résumé (the PDF stays private, not in this repo).
 * Dates below are held back until she approves publishing them (see config.showExperienceDates).
 */
export const experience: Role[] = [
  {
    org: "Clarity Clinic",
    place: "Chicago, IL",
    title: "Therapist",
    dates: "Oct 2026 – Present",
    points: [
      "Provides individual telehealth sessions across diverse mental health concerns as a full-time therapist",
      "Conducts full biopsychosocial assessments and uses mental health screeners",
      "Incorporates evidence-based practices in sessions",
      "Develops individualized treatment plans from client needs and clinical findings",
    ],
  },
  {
    org: "Centerstone",
    place: "Nashville, IN",
    title: "Family Support Specialist / Therapist",
    dates: "Aug 2021 – Dec 2026",
    assignments: [
      { label: "Life skills provider, Brown County High School (ages 14–18)", dates: "Aug 2021 – Aug 2023" },
      { label: "School-based therapy, Brown County High School and Middle School (ages 11–18)", dates: "Aug 2023 – Oct 2026" },
    ],
    points: [
      "Supported at-risk and underprivileged youth ages 14–18 as a life skills provider at Brown County High School",
      "Provided therapeutic sessions for youth ages 11–18 at Brown County High School and Middle School",
      "Supported families through Centerstone community mental health services and care coordination",
      "Documented client contacts and service plans in Centerstone case records",
    ],
  },
  {
    org: "Brown County High School",
    place: "Nashville, IN",
    title: "Life Skills Teacher",
    dates: "Oct 2022 – May 2023",
    points: [
      "Taught two daily basic skills classes to 15 high school students",
      "Created and delivered a skills-based curriculum each weekday",
      "Coordinated with internal and school staff to support instruction",
    ],
  },
  {
    org: "Indiana University",
    place: "Bloomington, IN",
    title: "Peer Mentor, FASE Mentoring",
    dates: "Aug 2020 – May 2022",
    points: [
      "Mentored first-year IU students as they adjusted to campus life and balanced academic workloads",
      "Shared insights from personal experience as a former mentee to support students’ transition to college",
    ],
  },
];

export interface Credential {
  name: string;
  detail: string;
  /** Verified year (from her résumé). Shown only when set. */
  year?: string;
}

export const credentials: {
  education: Credential[];
  /** Illinois is always public. Indiana shows only when NEXT_PUBLIC_SHOW_INDIANA_LSW=true. */
  illinoisLsw: Credential;
  indianaLsw: Credential;
  training: Credential[];
} = {
  education: [
    { name: "Master of Social Work (MSW)", detail: "Indiana University School of Social Work", year: "2024" },
    { name: "Bachelor of Social Work (BSW)", detail: "Indiana University", year: "2022" },
  ],
  illinoisLsw: { name: "Illinois Licensed Social Worker (LSW)", detail: "Issued by the Illinois Department of Financial and Professional Regulation" },
  indianaLsw: { name: "Indiana Licensed Social Worker (LSW)", detail: "Indiana Professional Licensing Agency" },
  training: [{ name: "Applied Suicide Intervention Skills Training (ASIST)", detail: "", year: "2025" }],
};

export interface WorkMode {
  id: "schools" | "session" | "families";
  title: string;
  /** Third person, drawn only from verified experience, until Dominique supplies her own wording. */
  body: string;
}

export const howIWork: WorkMode[] = [
  {
    id: "schools",
    title: "In Schools",
    body: "Dominique has provided therapeutic sessions for youth ages 11–18 at Brown County High School and Middle School. Earlier, she supported students ages 14–18 as a life skills provider and taught life skills classes at Brown County High School.",
  },
  {
    id: "session",
    title: "In Session",
    body: "In individual telehealth sessions, Dominique conducts full biopsychosocial assessments, uses mental health screeners, and brings evidence-based practices into her work. She develops individualized treatment plans from each client’s needs and clinical findings.",
  },
  {
    id: "families",
    title: "With Families",
    body: "Through Centerstone community mental health services, Dominique has supported families and coordinated care. She documented client contacts and service plans in case records.",
  },
];

/** Official IDFPR landing page (the direct lookup URL returned 403 to automated visitors). No license number is published here. */
export const idfprUrl = "https://idfpr.illinois.gov/";
