import type { ComponentType } from "react";

export interface Post {
  slug: string;
  title: string;
  /** ISO date, such as "2026-01-31". */
  date: string;
  Body: ComponentType;
}

// Newest first. While this list is empty, the Writing pages, their menu link
// and the home page section stay hidden.
export const posts: Post[] = [];
