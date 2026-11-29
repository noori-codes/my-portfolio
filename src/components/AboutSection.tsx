import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="about-section scroll-mt-[var(--header-h)] border-b border-border py-20 sm:py-28"
    >
      <div className="page-shell">
        <Reveal className="about-layout">
          <div className="about-layout__visual">
            <div className="about-layout__frame">
              <Image
                src={site.profileImage}
                alt={site.fullName}
                fill
                sizes="(max-width: 1024px) 80vw, 360px"
                className="object-cover object-[center_top] saturate-[0.94]"
              />
            </div>
            <p className="about-layout__caption">
              <span className="size-1.5 shrink-0 bg-accent" aria-hidden />
              {site.availabilityShort}
              <span className="text-muted-dim"> · </span>
              Kabul
            </p>
          </div>

          <div className="about-layout__copy">
            <p className="section-label">About</p>
            <h2 className="about-layout__title">{site.about.lead}</h2>

            <div className="about-layout__prose">
              {site.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 36)}>{paragraph}</p>
              ))}
            </div>

            <div className="about-layout__actions">
              <a
                href={site.contact.cv}
                download
                className="btn btn-outline btn-sm"
              >
                Download CV
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className="font-mono text-sm text-muted transition-colors hover:text-accent"
              >
                {site.contact.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
