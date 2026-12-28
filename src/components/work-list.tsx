import { Icon } from "@/components/icon";
import { TextLink } from "@/components/text-link";
import type { Experience } from "@/data/experience";

export function WorkList({ jobs }: { jobs: Experience[] }) {
  return (
    <div className="grid gap-10">
      {jobs.map((job) => (
        <article
          key={job.company}
          className="grid grid-cols-[32px_minmax(0,1fr)] sm:grid-cols-[36px_minmax(0,1fr)]"
        >
          <Icon name={job.icon} />
          <div>
            <h3>
              {job.url ? (
                <TextLink href={job.url}>{job.company}</TextLink>
              ) : (
                job.company
              )}
            </h3>
            <ul className="mt-1 grid gap-2 text-soft sm:gap-0">
              {job.roles.map((role) => (
                <li key={role.title} className="sm:flex sm:justify-between">
                  <span className="block">{role.title}</span>
                  <span className="block text-[0.875em]">{role.dates}</span>
                </li>
              ))}
            </ul>
            {job.summary && <p className="mt-3">{job.summary}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}
