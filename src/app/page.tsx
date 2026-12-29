import Image from "next/image";

import portrait from "@/assets/alvin-dang.jpg";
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
      <p className="opener mb-7">I build growth marketing from scratch.</p>
      <div className="prose-gap flow-root">
        <Image
          src={portrait}
          alt="Portrait of Alvin Dang"
          sizes="(min-width: 640px) 176px, 112px"
          preload
          className="float-right mt-1.5 mb-4 ml-6 w-28 rounded-lg sm:w-44 dark:brightness-85"
        />
        <p>
          At Wealthsimple, Homebase and now{" "}
          <TextLink href="https://relayfi.com">Relay</TextLink>, I started with
          lifecycle marketing: the emails, notifications and in-app messages
          people get once they sign up. Each time, I also took on product
          growth: getting people to join, start using the product and stay.
        </p>
        <p>
          After more than a decade in tech, what I enjoy most is still building
          a first version with a small team and finding out whether it works.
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
          Challenger, the top rank in Teamfight Tactics, for multiple sets,
          though I no longer play seriously. Away from games, I’m a home cook,
          an amateur barista and a lifelong Raptors fan.
        </p>
      </Section>
    </>
  );
}
