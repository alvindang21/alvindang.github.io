import { CompanyMark } from "@/components/company-mark";
import { TextLink } from "@/components/text-link";
import type { Experience } from "@/data/experience";
import { LINKEDIN } from "@/data/links";

export function WorkList({ jobs }: { jobs: Experience[] }) {
  return (
    <div className="grid gap-10">
      {jobs.map((job) => (
        <article
          key={job.company}
          className="grid grid-cols-[40px_minmax(0,1fr)] sm:grid-cols-[40px_minmax(0,1fr)_auto]"
        >
          <CompanyMark name={job.mark} company={job.company} />
          <div>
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
            {job.roles.map((role) => (
              <p key={role} className="text-soft">
                {role}
              </p>
            ))}
          </div>
          <p className="col-start-2 text-[0.875em] text-soft sm:col-start-3">
            {job.dates}
          </p>
          {job.summary && (
            <p className="col-start-2 mt-3 sm:col-end-4">{job.summary}</p>
          )}
        </article>
      ))}
      <p className="-mt-3 pl-10 text-soft">
        The longer version is on <TextLink href={LINKEDIN}>LinkedIn</TextLink>.
      </p>
    </div>
  );
}
