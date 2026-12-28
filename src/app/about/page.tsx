import type { Metadata } from "next";
import { IconList } from "@/components/icon-list";
import { Section } from "@/components/section";
import { TextLink } from "@/components/text-link";
import { experience } from "@/data/experience";
import { interests } from "@/data/interests";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <h1 className="sr-only">About</h1>
      <div className="prose-gap">
        <p>
          I’ve worked in tech for over a decade, mostly in product growth and
          lifecycle marketing.
        </p>
        <p>
          Below is a fuller picture of my work and what I’m into.
        </p>
      </div>

      <Section title="Work">
        <div className="grid gap-4">
          {experience.map((job) => (
            <article
              key={job.company}
              className="grid grid-cols-[40px_minmax(0,1fr)_auto]"
            >
              <span
                aria-hidden
                className="mt-0.5 size-6 rounded-[5px] bg-pill text-center text-xs leading-6 font-[560] text-heading"
              >
                {job.company[0]}
              </span>
              <h3>
                <TextLink href={job.url}>{job.company}</TextLink>
              </h3>
              {job.years && (
                <span className="text-[0.875em] text-soft">{job.years}</span>
              )}
              {job.role && (
                <p className="col-span-2 col-start-2 text-soft">{job.role}</p>
              )}
              {job.summary && (
                <p className="col-span-2 col-start-2">{job.summary}</p>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section title="Interests">
        <IconList items={interests} />
      </Section>
    </>
  );
}
