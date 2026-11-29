import Link from "next/link";
import { BrowserFrame } from "@/components/BrowserFrame";
import type { Project } from "@/lib/site";

type Props = {
  project: Project;
  index: number;
  reverse?: boolean;
  featured?: boolean;
};

export function FeaturedProject({
  project,
  index,
  reverse = false,
  featured = false,
}: Props) {
  const number = String(index + 1).padStart(2, "0");
  const stack = project.stack.slice(0, 5);
  const points = project.highlights.slice(0, featured ? 4 : 3);

  return (
    <article
      className={`flagship group ${featured ? "flagship--lead" : ""} ${
        reverse ? "flagship--reverse" : ""
      }`}
    >
      <div className="flagship__media">
        <div className="flagship__glow" aria-hidden />
        {project.image ? (
          <BrowserFrame
            src={project.image}
            alt={`${project.name} screenshot`}
            url={project.live}
            href={`/work/${project.slug}`}
            priority={featured}
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 60vw"
                : "(max-width: 1024px) 100vw, 55vw"
            }
            aspectClassName={
              featured
                ? "aspect-16/10 sm:aspect-[16/9]"
                : "aspect-4/3 sm:aspect-16/10"
            }
          />
        ) : (
          <Link
            href={`/work/${project.slug}`}
            className="relative flex aspect-16/10 items-center justify-center overflow-hidden border border-border bg-surface"
            aria-label={`${project.name} case study`}
          >
            <span className="font-mono text-sm tracking-[0.14em] text-muted-dim uppercase">
              {project.name}
            </span>
          </Link>
        )}
      </div>

      <div className="flagship__copy">
        <div className="flagship__meta">
          <span className="flagship__index">{number}</span>
          <span className="flagship__kind">{project.kind}</span>
          <span className="flagship__year">{project.year}</span>
        </div>

        <h3 className="flagship__title">
          <Link href={`/work/${project.slug}`}>{project.name}</Link>
        </h3>

        <p className="flagship__tagline">{project.tagline}</p>

        <p className="flagship__desc">{project.description}</p>

        {points.length > 0 ? (
          <ul className="flagship__points">
            {points.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        <ul className="flagship__stack">
          {stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="flagship__actions">
          <Link
            href={`/work/${project.slug}`}
            className="btn btn-outline btn-sm"
          >
            Case study
          </Link>
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flagship__link"
            >
              Live ↗
            </a>
          ) : null}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flagship__link"
            >
              Code ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
