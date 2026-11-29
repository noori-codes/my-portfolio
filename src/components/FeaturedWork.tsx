import { FeaturedProject } from "@/components/FeaturedProject";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export function FeaturedWork() {
  const featured = site.projects.filter((p) => p.featured);

  if (featured.length === 0) return null;

  return (
    <section
      id="work"
      className="scroll-mt-[var(--header-h)] border-b border-border py-20 sm:py-28"
    >
      <div className="page-shell">
        <Reveal className="mb-14 sm:mb-16">
          <p className="section-label">Work</p>
          <h2 className="section-title">Flagship products</h2>
          <p className="section-lede">
            Built end to end—auth, APIs, polish, and real deploys. Open a case
            study for the full write-up.
          </p>
        </Reveal>

        <div>
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 40}>
              <FeaturedProject
                project={project}
                index={index}
                reverse={index % 2 === 1}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
