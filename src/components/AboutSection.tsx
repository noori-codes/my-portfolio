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
          <div className="about-layout__visual flex items-center justify-center p-6">
            <div className="flex flex-col items-center justify-center text-center">
              {/* Stylized Code Symbol */}
              <p className="select-none bg-gradient-to-tr from-accent to-white bg-clip-text font-mono text-8xl font-bold tracking-tighter text-transparent sm:text-9xl">
                {"</>"}
              </p>

              {/* Status & Location Pill */}
              <div className="about-layout__caption mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-1.5 text-sm">
                <span className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                <span className="font-medium">{site.availabilityShort}</span>
                <span className="text-muted-dim">·</span>
                <span className="text-muted-dim">Kabul</span>
              </div>
            </div>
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
