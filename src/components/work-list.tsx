import { CompanyMark } from "@/components/company-mark";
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
            <CompanyMark name={job.mark} company={job.company} />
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

              {job.roles.map((role) => (
                <div key={role.title} className="role">
                  <div className="text-soft sm:flex sm:justify-between sm:gap-4">
                    <h4>{role.title}</h4>
                    <p
                      className={`shrink-0 text-[0.875em] ${onlyRole ? "sm:hidden" : ""}`}
                    >
                      {role.dates}
                    </p>
                  </div>
                  {role.summary && <p className="mt-3">{role.summary}</p>}
                  {role.accomplishments && (
                    <ul className="mt-3 grid list-disc gap-1.5 pl-[18px] marker:text-soft">
                      {role.accomplishments.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
