import { IconList } from "@/components/icon-list";
import { PostList } from "@/components/post-list";
import { Section } from "@/components/section";
import { SubscribeForm } from "@/components/subscribe-form";
import { TextLink } from "@/components/text-link";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Alvin Dang</h1>
      <div className="prose-gap">
        <p>
          I live in Toronto, where I work in marketing at{" "}
          <TextLink href="https://relayfi.com">Relay</TextLink> and make small
          software of my own.
        </p>
        <p>
          Previously at{" "}
          <TextLink href="https://wealthsimple.com">Wealthsimple</TextLink>, I
          built a team from scratch and launched TLDR, which became one of
          Canada’s most-read newsletters. I’ve also worked at{" "}
          <TextLink href="https://joinhomebase.com">Homebase</TextLink>,{" "}
          <TextLink href="https://shopify.com">Shopify</TextLink> and{" "}
          <TextLink href="https://blackberry.com">BlackBerry</TextLink>.
        </p>
        <p>
          After hours it’s games, clothes, coffee and the Raptors. There’s{" "}
          <TextLink href="/about">more about me here</TextLink>.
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

      <SubscribeForm />
    </>
  );
}
