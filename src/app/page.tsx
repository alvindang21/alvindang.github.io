import { IconList } from "@/components/icon-list";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { TextLink } from "@/components/text-link";
import { WorkList } from "@/components/work-list";
import { experience } from "@/data/experience";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Alvin Dang</h1>
      <p className="opener mb-7">
        I build marketing and growth from the ground up.
      </p>
      <div className="prose-gap">
        <p>
          I’ve worked in tech for over a decade. At Wealthsimple, Homebase and
          now <TextLink href="https://relayfi.com">Relay</TextLink>, I started
          with lifecycle marketing and ended up leading product growth as well.
        </p>
        <p>
          I look for the small change that moves something much bigger, at work
          and in the things I build with AI after hours.
        </p>
      </div>

      {projects.length > 0 && (
        <Section title="Active projects">
          <IconList items={projects} />
        </Section>
      )}

      {posts.length > 0 && (
        <Section title="Latest writing">
          <PostList posts={posts.slice(0, 3)} />
        </Section>
      )}

      <Section title="Work">
        <WorkList jobs={experience} />
      </Section>

      <Section title="Interests">
        <p>
          My favourite games are Final Fantasy VII and Diablo II. I reached
          Challenger, the top rank in Teamfight Tactics, for multiple sets
          before I stopped playing seriously. Away from games, I’m a home cook,
          an amateur barista and a lifelong Raptors fan.
        </p>
      </Section>
    </>
  );
}
