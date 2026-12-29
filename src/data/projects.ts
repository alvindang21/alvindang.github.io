import type { IconName } from "@/components/icon";

export interface Project {
  name: string;
  description: string;
  icon: IconName;
  url?: string;
  /** Short label shown on the projects page, such as "Active". */
  status?: string;
}

// While this list is empty, the Projects page, its menu link and the
// home page section stay hidden.
export const projects: Project[] = [];
