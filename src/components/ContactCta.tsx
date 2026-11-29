import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { Reveal } from "@/components/Reveal";
import { SocialIcons } from "@/components/SocialIcons";
import { site } from "@/lib/site";

export function ContactCta() {
  return (
    <section
      id="contact"
      className="scroll-mt-[var(--header-h)] border-t border-border py-20 sm:py-28"
    >
      <div className="page-shell">
        <Reveal>
          <p className="section-label">Contact</p>
          <h2 className="section-title max-w-2xl">
            Building something that needs a full-stack hand?
          </h2>
          <p className="section-lede">
            Products, APIs, or collaboration—tell me what you&apos;re building.
            I usually reply within a day or two.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <Reveal delay={40}>
            <p className="section-label">Message</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Write me directly
            </h3>
            <p className="mt-3 mb-9 max-w-md text-sm leading-relaxed text-muted">
              Name, email, and a short note on the goal or timeline.
            </p>
            <ContactForm />
          </Reveal>

          <Reveal
            delay={80}
            className="h-fit border-t border-border pt-8 lg:sticky lg:top-24 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
          >
            <p className="section-label">Elsewhere</p>
            <p className="mt-3 mb-8 text-sm leading-relaxed text-muted">
              Prefer email, GitHub, or YouTube? Use these.
            </p>

            <div className="space-y-7">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-muted-dim uppercase">
                  Email
                </p>
                <CopyEmail className="mt-2" />
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-muted-dim uppercase">
                  Social
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  <a
                    href={site.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-muted transition-colors hover:text-accent"
                  >
                    GitHub · noori-codes ↗
                  </a>
                  <a
                    href={site.contact.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-muted transition-colors hover:text-accent"
                  >
                    YouTube · @techwithimx ↗
                  </a>
                </div>
                <div className="mt-4">
                  <SocialIcons />
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-muted-dim uppercase">
                  Location
                </p>
                <p className="mt-2 text-sm text-foreground/90">{site.location}</p>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-muted-dim uppercase">
                  Resume
                </p>
                <a
                  href={site.contact.cv}
                  download
                  className="mt-2 inline-block font-mono text-sm text-muted transition-colors hover:text-accent"
                >
                  Download CV (PDF) ↓
                </a>
              </div>

              <div className="border-t border-border pt-7">
                <p className="font-mono text-[10px] tracking-[0.16em] text-muted-dim uppercase">
                  Response time
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Most messages get a reply within 1–2 days.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
