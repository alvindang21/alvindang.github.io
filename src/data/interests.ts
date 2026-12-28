import type { IconName } from "@/components/icon";

export interface Interest {
  name: string;
  description: string;
  icon: IconName;
}

export const interests: Interest[] = [
  {
    name: "Games",
    description: "Final Fantasy VII and Diablo II.",
    icon: "games",
  },
  {
    name: "Clothes",
    description: "The Row, Lemaire, Issey Miyake.",
    icon: "clothes",
  },
  {
    name: "Coffee",
    description: "Amateur barista.",
    icon: "coffee",
  },
  {
    name: "Cooking",
    description: "Avid home cook.",
    icon: "cooking",
  },
  {
    name: "Basketball",
    description: "Lifelong Raptors fan.",
    icon: "basketball",
  },
];
