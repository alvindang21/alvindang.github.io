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
      <p className="opener mb-7">I ask everyone how they make their coffee.</p>
      <div className="prose-gap">
        <p>
          I work in marketing and product growth at{" "}
          <TextLink href="https://relayfi.com">Relay</TextLink>, and I’ve worked
          in tech for over a decade.
        </p>
        <p>
          After hours I’m usually cooking, making coffee or building something
          with AI.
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
          My favourite games are Final Fantasy VII and Diablo II, and I spent
          about five years playing a lot of Teamfight Tactics. I’m also a
          lifelong Raptors fan.
        </p>
      </Section>
    </>
  );
}
