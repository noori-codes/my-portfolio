import type { ComponentType } from "react";
import { Reveal } from "@/components/Reveal";
import {
  IconApi,
  IconCloud,
  IconCode,
  IconDatabase,
  IconGit,
  IconLock,
  IconNest,
  IconNext,
  IconPrisma,
  IconReact,
  IconServer,
  IconTailwind,
  IconTerminal,
  IconTriangle,
  IconTypeScript,
} from "@/components/SkillIcons";

type Skill = {
  name: string;
  Icon: ComponentType<{ className?: string }>;
};

type SkillGroup = {
  label: string;
  items: Skill[];
};

const groups: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      { name: "JavaScript", Icon: IconCode },
      { name: "TypeScript", Icon: IconTypeScript },
      { name: "React", Icon: IconReact },
      { name: "Next.js", Icon: IconNext },
      { name: "Tailwind CSS", Icon: IconTailwind },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", Icon: IconServer },
      { name: "Express", Icon: IconApi },
      { name: "NestJS", Icon: IconNest },
      { name: "REST APIs", Icon: IconApi },
      { name: "JWT / Auth.js", Icon: IconLock },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "PostgreSQL", Icon: IconDatabase },
      { name: "MongoDB", Icon: IconDatabase },
      { name: "Prisma", Icon: IconPrisma },
      { name: "Supabase", Icon: IconCloud },
    ],
  },
  {
    label: "Tooling",
    items: [
      { name: "Git", Icon: IconGit },
      { name: "Linux", Icon: IconTerminal },
      { name: "Vercel", Icon: IconTriangle },
    ],
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="skills-section scroll-mt-[var(--header-h)] border-b border-border py-20 sm:py-28"
    >
      <div className="page-shell">
        <Reveal className="max-w-xl">
          <p className="section-label">Skills</p>
          <h2 className="section-title">Technical skills</h2>
          <p className="section-lede">
            The stack I use to ship full-stack products.
          </p>
        </Reveal>

        <Reveal delay={50} className="skills-list">
          {groups.map((group) => (
            <div key={group.label} className="skills-row">
              <h3 className="skills-row__label">{group.label}</h3>
              <ul className="skills-row__tags">
                {group.items.map(({ name, Icon }) => (
                  <li key={name}>
                    <span className="skill-tag">
                      <Icon className="skill-tag__icon" />
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
