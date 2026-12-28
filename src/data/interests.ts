import type { IconName } from "@/components/icon";

export interface Interest {
  name: string;
  description: string;
  icon: IconName;
}

export const interests: Interest[] = [
  {
    name: "Games",
    description: "Final Fantasy VII, Diablo II and Teamfight Tactics.",
    icon: "games",
  },
  {
    name: "Clothes",
    description: "The Row, Lemaire, Issey Miyake.",
    icon: "clothes",
  },
  {
    name: "Coffee",
    description: "Amateur barista, mediocre home cook.",
    icon: "coffee",
  },
  {
    name: "Basketball",
    description: "Lifelong Raptors fan.",
    icon: "basketball",
  },
];
