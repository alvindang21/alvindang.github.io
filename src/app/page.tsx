import { IconList } from "@/components/icon-list";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { TextLink } from "@/components/text-link";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Alvin Dang</h1>
      <div className="prose-gap">
        <p>
          I connect things that don’t obviously connect. I also ask everyone how
          they make their coffee.
        </p>
        <p>
          I work in marketing and product growth at{" "}
          <TextLink href="https://relayfi.com">Relay</TextLink>. Before that I
          was at <TextLink href="https://joinhomebase.com">Homebase</TextLink>,{" "}
          <TextLink href="https://wealthsimple.com">Wealthsimple</TextLink>,{" "}
          <TextLink href="https://shopify.com">Shopify</TextLink> and{" "}
          <TextLink href="https://blackberry.com">BlackBerry</TextLink>. At
          Wealthsimple I built the first version of TLDR, now billed as Canada’s
          most-read financial newsletter.
        </p>
        <p>
          After hours I’m usually cooking, making coffee or building something
          with AI. There’s <TextLink href="/about">more about me here</TextLink>.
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
    </>
  );
}
