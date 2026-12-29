import { TextLink } from "@/components/text-link";
import type { Post } from "@/data/posts";

export function PostList({
  posts,
  showYear = false,
}: {
  posts: Post[];
  showYear?: boolean;
}) {
  return (
    <ul className="grid gap-4">
      {posts.map((post) => (
        <li key={post.slug} className="flex justify-between gap-5">
          <TextLink href={`/writing/${post.slug}`}>{post.title}</TextLink>
          {showYear && (
            <span className="text-soft">{post.date.slice(0, 4)}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
