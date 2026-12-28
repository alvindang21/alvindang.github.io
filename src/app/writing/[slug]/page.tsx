import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts } from "@/data/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: posts.find((post) => post.slug === slug)?.title };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((post) => post.slug === slug);
  if (!post) notFound();

  const date = new Date(post.date).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <article>
      <h1 className="heading">{post.title}</h1>
      <time dateTime={post.date} className="small mt-1 mb-10 block">
        {date}
      </time>
      <div className="post">
        <post.Body />
      </div>
    </article>
  );
}
