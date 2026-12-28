import type { IconName } from "@/components/icon";

export interface Experience {
  company: string;
  icon: IconName;
  url?: string;
  /** Newest first. */
  roles: { title: string; dates: string }[];
  summary: string;
}

export const experience: Experience[] = [
  {
    company: "Relay",
    icon: "card",
    url: "https://relayfi.com",
    roles: [
      {
        title: "Senior Director, Lifecycle Marketing",
        dates: "Sep 2026 – Present",
      },
      { title: "Director, Lifecycle Marketing", dates: "Mar 2025 – Sep 2026" },
    ],
    summary:
      "Lifecycle marketing means working out when to message people and when to leave them alone. I got promoted in 2026, so one of those is going well.",
  },
  {
    company: "Homebase",
    icon: "clock",
    url: "https://joinhomebase.com",
    roles: [{ title: "Director, Lifecycle Marketing", dates: "2022 – 2025" }],
    summary:
      "Started as a consultant, then became Director. Consulting turns out to be a job interview where you send invoices.",
  },
  {
    company: "Wealthsimple",
    icon: "chart",
    url: "https://wealthsimple.com",
    roles: [
      { title: "Growth Product Manager", dates: "2021 – 2022" },
      { title: "Head of Lifecycle Marketing", dates: "2018 – 2021" },
    ],
    summary:
      "Built the lifecycle marketing function from the ground up, and the first version of TLDR, now billed as Canada’s most-read financial newsletter. Then I moved into product, which is where marketers go to find out why things take so long.",
  },
  {
    company: "Shopify",
    icon: "bag",
    url: "https://shopify.com",
    roles: [{ title: "Marketing Automation", dates: "2016 – 2018" }],
    summary:
      "Joined the early growth team. Marketing automation is teaching a computer to say “just checking in” so a person doesn’t have to.",
  },
  {
    company: "Ariad Communications",
    icon: "envelope",
    roles: [
      {
        title: "Marketing Specialist, Digital Messaging",
        dates: "2014 – 2016",
      },
    ],
    summary: "“Digital Messaging” was the most 2014 job title available.",
  },
  {
    company: "BlackBerry",
    icon: "phone",
    url: "https://blackberry.com",
    roles: [{ title: "Marketing Specialist, CRM", dates: "2013 – 2014" }],
    summary: "I joined BlackBerry in 2013. My timing has improved since.",
  },
];
