import { Icon } from "@/components/icon";
import type { Experience } from "@/data/experience";

export function WorkList({ jobs }: { jobs: Experience[] }) {
  return (
    <div className="grid gap-10">
      {jobs.map((job) => {
        // A single role puts its dates beside the company name.
        const onlyRole = job.roles.length === 1 ? job.roles[0] : undefined;

        return (
          <article
            key={job.company}
            className="grid grid-cols-[40px_minmax(0,1fr)]"
          >
            <Icon name={job.icon} large />
            <div>
              <div className="flex justify-between gap-4">
                <h3>
                  {job.url ? (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="company-link"
                    >
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                {onlyRole && (
                  <span className="hidden shrink-0 text-[0.875em] text-soft sm:block">
                    {onlyRole.dates}
                  </span>
                )}
              </div>

              <div className="grid gap-1.5 text-soft sm:gap-0">
                {job.roles.map((role) => (
                  <div
                    key={role.title}
                    className="sm:flex sm:justify-between sm:gap-4"
                  >
                    <p>{role.title}</p>
                    <p
                      className={`shrink-0 text-[0.875em] ${onlyRole ? "sm:hidden" : ""}`}
                    >
                      {role.dates}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-3">{job.summary}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
