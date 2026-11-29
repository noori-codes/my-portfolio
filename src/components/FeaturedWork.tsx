import { FeaturedProject } from "@/components/FeaturedProject";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function FeaturedWork() {
  const featured = site.projects.filter((p) => p.featured);
  const [lead, ...rest] = featured;

  if (!lead) return null;

  return (
    <section
      id="work"
      className="scroll-mt-[var(--header-h)] border-b border-border py-20 sm:py-28"
    >
      <div className="page-shell">
        <Reveal className="flagship-header mb-14 sm:mb-20">
          <div className="flagship-header__top">
            <p className="section-label">Work</p>
            <p className="flagship-header__count font-mono text-[11px] tracking-[0.14em] text-muted-dim uppercase">
              {String(featured.length).padStart(2, "0")} products
            </p>
          </div>
          <h2 className="section-title">Flagship products</h2>
          <p className="section-lede">
            Built end to end—auth, APIs, polish, and real deploys. Open a case
            study for the full write-up.
          </p>
        </Reveal>

        <Reveal>
          <FeaturedProject project={lead} index={0} featured />
        </Reveal>

        {rest.length > 0 ? (
          <div className="mt-20 space-y-20 border-t border-border pt-20 sm:mt-24 sm:space-y-24 sm:pt-24">
            {rest.map((project, index) => (
              <Reveal key={project.slug} delay={index * 50}>
                <FeaturedProject
                  project={project}
                  index={index + 1}
                  reverse={index % 2 === 0}
                />
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
