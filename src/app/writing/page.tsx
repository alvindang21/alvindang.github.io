import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostList } from "@/components/post-list";
import { posts } from "@/data/posts";

export const metadata: Metadata = { title: "Writing" };

export default function Writing() {
  if (posts.length === 0) notFound();

  return (
    <>
      <h1 className="heading mb-7">Writing</h1>
      <PostList posts={posts} showYear />
    </>
  );
}
