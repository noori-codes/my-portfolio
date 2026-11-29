import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

const skillGroups = [
  { label: "Frontend", items: site.skills.frontend },
  { label: "Backend", items: site.skills.backend },
  { label: "Data", items: site.skills.database },
  { label: "Tools", items: site.skills.tools },
] as const;

const featuredNames = site.projects
  .filter((p) => p.featured)
  .map((p) => p.name)
  .join(", ");

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-[var(--header-h)] border-b border-border">
      <div className="border-b border-border py-20 sm:py-28">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="section-label">About</p>
            <h2 className="section-title max-w-sm">Build it. Ship it.</h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              {site.summary}
            </p>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-dim">
              {site.fullName} — {site.role} based in {site.location}. Flagship
              work: {featuredNames}.
            </p>
            <a
              href={site.contact.cv}
              download
              className="mt-8 inline-block font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              Download CV ↓
            </a>
          </Reveal>
        </div>
      </div>

      <div className="border-b border-border py-16 sm:py-20">
        <div className="page-shell">
          <Reveal className="mb-12">
            <p className="section-label">Focus</p>
            <h2 className="section-title">What I build for</h2>
          </Reveal>

          <div className="grid gap-10 border-t border-border pt-10 lg:grid-cols-3 lg:gap-12">
            {site.services.map((service, i) => (
              <Reveal key={service.title} delay={i * 50}>
                <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-4 max-w-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 sm:py-20">
        <div className="page-shell">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-label">Stack</p>
              <h2 className="section-title">Tools I ship with</h2>
            </div>
            <p className="max-w-xs font-mono text-[11px] leading-relaxed tracking-wide text-muted-dim">
              Focused JavaScript stack—clear layers, practical tools.
            </p>
          </Reveal>

          <div className="grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, i) => (
              <Reveal key={group.label} delay={i * 40}>
                <h3 className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                  {group.label}
                </h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="text-sm text-foreground/85">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80} className="mt-10 border-t border-border pt-7">
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted-dim uppercase">
              Concepts
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {site.concepts.join(" · ")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
