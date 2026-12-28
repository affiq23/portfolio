import type { Metadata } from "next";
import ProjectLinks from "../components/project-links";
import { projects } from "../data";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="wrap pb-16 pt-10 md:pb-24 md:pt-16">
      <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Projects</h1>
      <div className="mt-10 md:mt-14">
        {projects.map((project) => (
          <article
            key={project.title}
            className="grid gap-x-12 gap-y-5 border-t border-line py-10 md:grid-cols-[2fr_3fr]"
          >
            <div>
              <h2 className="font-display text-2xl font-bold leading-snug">{project.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {project.tech.join(", ")}
              </p>
              <div className="mt-2">
                <ProjectLinks {...project} />
              </div>
            </div>
            <div>
              <p className="text-lg leading-relaxed">{project.description}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-[#b5b5b5]">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
