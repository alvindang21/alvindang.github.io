import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icon";
import { TextLink } from "@/components/text-link";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  if (projects.length === 0) notFound();

  return (
    <>
      <h1 className="heading mb-5">Projects</h1>
      <ul className="border-b border-rule">
        {projects.map((project) => (
          <li
            key={project.name}
            className="grid grid-cols-[32px_minmax(0,1fr)_auto] border-t border-rule py-4 sm:grid-cols-[36px_128px_minmax(0,1fr)_auto]"
          >
            <Icon name={project.icon} />
            <span>
              {project.url ? (
                <TextLink href={project.url}>{project.name}</TextLink>
              ) : (
                project.name
              )}
            </span>
            <p className="col-span-2 col-start-2 row-start-2 text-soft sm:col-span-1 sm:col-start-3 sm:row-start-1">
              {project.description}
            </p>
            {project.status && (
              <span className="col-start-3 row-start-1 text-[0.75em] text-soft sm:col-start-4">
                {project.status}
              </span>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
