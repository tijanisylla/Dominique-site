import { config } from "@/lib/config";
import { site, about, experience, credentials, howIWork, idfprUrl } from "@/content/site";
import {
  artworks,
  aboutPortrait,
  creativePortrait,
  FEATURED_PLACEHOLDER,
  GALLERY_SLOTS,
} from "@/content/artworks";
import { HowIWork } from "@/components/HowIWork";
import { Gallery } from "@/components/Gallery";
import { DocViewer } from "@/components/DocViewer";
import { Monogram } from "@/components/Monogram";
import { JsonLd } from "@/components/JsonLd";
import { portraitStyle } from "@/lib/portrait";
import { SocialLinks } from "@/components/SocialLinks";

export default function Home() {
  const preview = !config.isProduction;
  const featured = artworks.find((a) => a.featured) ?? artworks[0];
  /**
   * Hero media: approved featured artwork leads. Until then the creative (overalls) portrait is the
   * main framed image and runs the reveal. The portrait becomes the small offset frame once
   * artwork is featured. Neutral placeholders fill empty slots in preview only.
   */
  const main = featured
    ? ({ kind: "art", art: featured } as const)
    : creativePortrait
      ? ({ kind: "portrait", portrait: creativePortrait } as const)
      : preview
        ? ({ kind: "ph" } as const)
        : null;
  const showSmall = featured
    ? Boolean(creativePortrait) || preview
    : !creativePortrait && preview;
  const showHeroArt = main !== null;
  const placeholderCount = preview ? Math.max(0, GALLERY_SLOTS - artworks.length) : 0;
  const showGallery = artworks.length > 0 || placeholderCount > 0;
  const email = config.contactEmail;
  const hasSocials = config.socials.length > 0;
  const showContact = Boolean(email) || hasSocials || preview;

  const ratio =
    main?.kind === "art"
      ? { width: main.art.image.width, height: main.art.image.height }
      : main?.kind === "portrait"
        ? { width: main.portrait.width, height: main.portrait.height }
        : FEATURED_PLACEHOLDER;

  const nav = [
    { href: "#about", label: "About" },
    { href: "#how-i-work", label: "How I Work" },
    ...(showGallery ? [{ href: "#artwork", label: "Artwork" }] : []),
    { href: "#resume", label: "Résumé & Credentials" },
    ...(showContact ? [{ href: "#contact", label: "Contact" }] : []),
  ];

  const showIndiana = config.showIndianaLsw;
  const [msw, ...otherEducation] = credentials.education;

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#top">
          <Monogram className="brand-mark" />
          Dominique Caldwell
        </a>
        <nav aria-label="Primary">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className={showHeroArt ? "hero" : "hero hero-solo"} id="top" aria-labelledby="h1">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="eyebrow">Chicago, Illinois</p>
              <h1 id="h1">{site.name}</h1>
              <p className="tagline reveal-text">{site.tagline}</p>
              <p className="lede reveal-text">
                School-based therapy for youth ages 11–18, family support, and care coordination,
                with behavioral health assessment, treatment planning, and individual telehealth.
              </p>
              <p className="cta-row">
                {email ? (
                  <a className="btn btn-primary" href={`mailto:${email}`}>
                    {site.ctaLabel}
                  </a>
                ) : (
                  preview && (
                    <span className="setup-note">
                      Setup: the hiring contact link appears once NEXT_PUBLIC_CONTACT_EMAIL is set.
                    </span>
                  )
                )}
                <a className="btn btn-ghost" href="#resume">
                  {site.resumeLabel}
                </a>
              </p>
            </div>

            {showHeroArt && (
              <div className="hero-art">
                {main && (
                  <figure className="mat">
                    <div
                      className="frame"
                      style={{ aspectRatio: `${ratio.width} / ${ratio.height}` }}
                    >
                      {main.kind === "art" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="print"
                          src={main.art.image.src}
                          alt={main.art.alt}
                          width={main.art.image.width}
                          height={main.art.image.height}
                          fetchPriority="high"
                        />
                      ) : main.kind === "portrait" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="print"
                          src={main.portrait.src}
                          alt={main.portrait.alt}
                          width={main.portrait.width}
                          height={main.portrait.height}
                          fetchPriority="high"
                        />
                      ) : (
                        <div className="ph print" aria-hidden="true" />
                      )}
                      <span className="layer layer-plum" aria-hidden="true" />
                      <span className="layer layer-blush" aria-hidden="true" />
                    </div>
                    {main.kind !== "portrait" && (
                      <figcaption className="reveal-text">
                        {main.kind === "art"
                          ? `${main.art.title}, ${main.art.medium}, ${main.art.year}`
                          : "Hero image placeholder"}
                      </figcaption>
                    )}
                  </figure>
                )}
                {main && showSmall && (
                  <div className="portrait-frame">
                    {featured && creativePortrait ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={creativePortrait.src}
                        alt={creativePortrait.alt}
                        width={creativePortrait.width}
                        height={creativePortrait.height}
                        style={portraitStyle({ ...creativePortrait, center: undefined })}
                      />
                    ) : (
                      <div className="ph" aria-hidden="true" />
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" className="about" aria-labelledby="about-h">
          <div className="wrap about-grid">
            <div className="about-head">
              <p className="eyebrow">About</p>
              <h2 id="about-h">
                Care that <em>listens first</em>
              </h2>
              {(aboutPortrait || preview) && (
                <div className="about-portrait">
                  {aboutPortrait ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={aboutPortrait.src}
                      alt={aboutPortrait.alt}
                      width={aboutPortrait.width}
                      height={aboutPortrait.height}
                      loading="lazy"
                      style={portraitStyle(aboutPortrait)}
                    />
                  ) : (
                    <div className="ph" aria-hidden="true" />
                  )}
                </div>
              )}
            </div>
            <div className="about-body">
              <p className="statement">{about.paragraphs[0]}</p>
              {about.paragraphs.slice(1).map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ol className="focus" aria-label="Areas of focus">
                {about.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- How I Work ---------- */}
        <section id="how-i-work" className="hiw" aria-labelledby="hiw-h">
          <noscript>
            <style>{".hiw-panel{display:block !important}"}</style>
          </noscript>
          <div className="wrap">
            <p className="eyebrow">Approach</p>
            <h2 id="hiw-h">
              How I <em>Work</em>
            </h2>
            <HowIWork modes={howIWork} />
          </div>
        </section>

        {/* ---------- Artwork ---------- */}
        {showGallery && (
          <section id="artwork" className="artwork" aria-labelledby="art-h">
            <div className="wrap">
              <p className="eyebrow">Artwork</p>
              <h2 id="art-h">
                Selected <em>Artwork</em>
              </h2>
              <Gallery items={artworks} placeholders={placeholderCount} />
            </div>
          </section>
        )}

        {/* ---------- Résumé & Credentials ---------- */}
        <section id="resume" className="resume" aria-labelledby="resume-h">
          <div className="wrap">
            <div className="resume-head">
              <div>
                <p className="eyebrow">Background</p>
                <h2 id="resume-h">
                  Résumé &amp; <em>Credentials</em>
                </h2>
              </div>
              {config.resumeUrl && (
                <a className="btn btn-primary" href={config.resumeUrl} download>
                  {site.downloadLabel}
                </a>
              )}
            </div>

            <div className="cred-grid">
              {/* Licensure */}
              <article className="cred-card cred-license" aria-labelledby="license-h">
                <p className="cred-eyebrow">Credential</p>
                <h3 id="license-h">Licensure</h3>
                <div className="cred-body">
                  {config.showIllinoisLsw && (
                    <div className="lic-entry">
                      <p className="lic-name">{credentials.illinoisLsw.name}</p>
                      <p className="lic-state">{credentials.illinoisLsw.detail}</p>
                    </div>
                  )}
                  {showIndiana && (
                    <div className="lic-entry">
                      <p className="lic-name">{credentials.indianaLsw.name}</p>
                      <p className="lic-state">{credentials.indianaLsw.detail}</p>
                    </div>
                  )}
                </div>
                <div className="cred-actions">
                  {config.showIllinoisLsw && (
                    <a
                      className="btn btn-light"
                      href={idfprUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verify Illinois license
                      <span className="sr-only"> (opens the official IDFPR website in a new tab)</span>
                    </a>
                  )}
                  {showIndiana && config.licenseCopy ? (
                    <DocViewer
                      label="View Indiana credential"
                      src={config.licenseCopy}
                      alt="Redacted proof of Indiana social work licensure. The license number, address and date of birth are covered."
                      caption="Indiana Professional Licensing Agency proof of licensure. License number, address and date of birth are redacted."
                    />
                  ) : null}
                </div>
              </article>

              {/* Education */}
              <article className="cred-card" aria-labelledby="edu-h">
                <p className="cred-eyebrow">Credential</p>
                <h3 id="edu-h">Education</h3>
                <div className="cred-body">
                  {credentials.education.map((c) => (
                    <div className="lic-entry" key={c.name}>
                      <p className="lic-name">{c.name}</p>
                      <p className="lic-state">
                        {c.detail}
                        {c.year ? ` · ${c.year}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
                {config.diplomaCopy ? (
                  <div className="cred-actions">
                    <DocViewer
                      thumb
                      label="View diploma"
                      src={config.diplomaCopy}
                      alt="Redacted copy of the Indiana University Master of Social Work diploma. Signatures and the middle name are covered."
                      caption="Indiana University School of Social Work, Master of Social Work, May 3, 2024. Signatures and middle name are redacted."
                    />
                  </div>
                ) : null}
              </article>

              {/* Training */}
              <article className="cred-card" aria-labelledby="train-h">
                <p className="cred-eyebrow">Credential</p>
                <h3 id="train-h">Training</h3>
                <div className="cred-body">
                  {credentials.training.map((c) => (
                    <div className="lic-entry" key={c.name}>
                      <p className="lic-name">{c.name}</p>
                      {c.year ? <p className="lic-state">{c.year}</p> : null}
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <div className="experience">
              <h3 className="exp-h">Experience</h3>
              <ol className="timeline">
                {experience.map((r) => (
                  <li key={r.org}>
                    <div className="role-meta">
                      <h4>{r.org}</h4>
                      <p className="role-title">{r.title}</p>
                      <p className="dates">
                        {r.place}
                        {config.showExperienceDates && r.dates ? ` · ${r.dates}` : ""}
                      </p>
                    </div>
                    <div className="role-detail">
                      {config.showExperienceDates && r.assignments?.length ? (
                        <ul className="assignments" aria-label={`${r.org} assignments`}>
                          {r.assignments.map((s) => (
                            <li key={s.label}>
                              <span>{s.label}</span>
                              {s.dates ? <span className="dates">{s.dates}</span> : null}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <ul>
                        {r.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        {showContact && (
          <section id="contact" className="contact" aria-labelledby="contact-h">
            <div className="wrap contact-grid">
              <div>
                <p className="eyebrow">Contact</p>
                <h2 id="contact-h">
                  Hiring <em>inquiries</em>
                </h2>
                {email ? (
                  <>
                    <p>For employment opportunities, please reach out by email.</p>
                    <p className="contact-actions">
                      <a className="btn btn-light" href={`mailto:${email}`}>
                        {email}
                      </a>
                      {config.contactPhone && (
                        <a
                          className="btn btn-outline-light"
                          href={`tel:${config.contactPhone.replace(/[^+\d]/g, "")}`}
                        >
                          {config.contactPhone}
                        </a>
                      )}
                    </p>
                  </>
                ) : (
                  <p className="setup-note-dark">
                    Setup: add NEXT_PUBLIC_CONTACT_EMAIL to show the hiring email here.
                  </p>
                )}
              </div>
              {(hasSocials || preview) && (
                <div>
                  <h3>Find me online</h3>
                  <SocialLinks />
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <p className="footer-brand">
            <Monogram className="footer-mark" />
            <span>
            © {new Date().getFullYear()} {site.personName}, MSW, LSW · {site.location}
            </span>
          </p>
          <SocialLinks compact />
        </div>
      </footer>
      <JsonLd />
    </>
  );
}
