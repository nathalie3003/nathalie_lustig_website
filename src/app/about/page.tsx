import type { Metadata } from "next";
import { about } from "@/content/about";
import { getSiteSettings } from "@/lib/queries";
import { LifeCarousel } from "@/components/LifeCarousel";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TypedTopics } from "@/components/TypedTopics";

export const metadata: Metadata = {
  title: "About — The Basis Point",
  description:
    "Nathalie Lustig: LSE Economics graduate, CFA Level I, writing notes on rates, credit and sovereign issuance.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const paragraphs =
    settings?.aboutParagraphs && settings.aboutParagraphs.length > 0
      ? settings.aboutParagraphs
      : about.paragraphs;

  const email = about.contact.find((c) => c.label === "Email");
  const linkedIn = about.contact.find((c) => c.label === "LinkedIn");

  return (
    <div className="about-page">
      <span className="about-eyebrow">{about.headline}</span>
      <TypedTopics
        as="h1"
        className="about-heading"
        lead={about.headlineLead}
        words={about.headlineEndings}
        srText={`${about.headlineLead} ${about.headlineEndings[0]}`}
      />

      <div className="about-split">
        {/* Half CV, half everything else: the side column is the professional
            glance, the main column is the person. */}
        <aside className="about-side">
          <LifeCarousel />

          <dl className="about-facts">
            {about.credentials.map((c) => (
              <div key={c.label} className="about-fact">
                <dt>{c.label}</dt>
                <dd>
                  {c.value.map((line, i) => (
                    <span key={i}>{line}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <div className="about-actions">
            {email ? (
              <a className="about-btn about-btn-primary" href={email.href}>
                Email me
              </a>
            ) : null}
            {linkedIn ? (
              <a
                className="about-btn about-btn-ghost"
                href={linkedIn.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            ) : null}
          </div>
        </aside>

        <div className="about-main">
          <div className="about-bio-text">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <section className="about-interests" aria-labelledby="interests-title">
            <div className="about-interests-head">
              <h2 id="interests-title" className="about-h2">Interests</h2>
              <span className="about-interests-sub">Something to talk about</span>
            </div>
            <ul className="about-pills">
              {about.interests.map((t) => (
                <li key={t} className="about-pill">{t}</li>
              ))}
            </ul>
          </section>

          <ProjectsSection />
        </div>
      </div>
    </div>
  );
}
