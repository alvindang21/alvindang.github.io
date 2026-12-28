import type { CompanyMarkName } from "@/components/company-mark";

export interface Role {
  title: string;
  dates: string;
  summary?: string;
  accomplishments?: string[];
}

export interface Experience {
  company: string;
  mark?: CompanyMarkName;
  url?: string;
  /** Newest first. */
  roles: Role[];
}

export const experience: Experience[] = [
  {
    company: "Relay",
    mark: "relay",
    url: "https://relayfi.com",
    roles: [
      {
        title: "Senior Director, Lifecycle Marketing",
        dates: "Sep 2026 – Present",
        summary: "Scaling lifecycle marketing and product growth.",
      },
      {
        title: "Director, Lifecycle Marketing",
        dates: "Mar 2025 – Sep 2026",
        summary: "Building lifecycle marketing.",
      },
    ],
  },
  {
    company: "Homebase",
    mark: "homebase",
    url: "https://joinhomebase.com",
    roles: [
      {
        title: "Director, Lifecycle Marketing",
        dates: "Jun 2023 – Feb 2025",
        summary: "Built and scaled lifecycle marketing from 0 to 1.",
        accomplishments: [
          "Led an experimental product growth squad at the same time, tackling referrals, virality and acquisition across two audiences",
        ],
      },
      { title: "Consultant", dates: "Sep 2022 – May 2023" },
    ],
  },
  {
    company: "Wealthsimple",
    mark: "wealthsimple",
    url: "https://wealthsimple.com",
    roles: [
      {
        title: "Growth Product Manager",
        dates: "2021 – 2022",
        summary:
          "Led two new product growth functions: marketing technology and dotcom acquisition.",
        accomplishments: [
          "Built, enabled and scaled growth marketing rigor, experimentation, attribution and measurement across channels",
        ],
      },
      {
        title: "Head of Lifecycle Marketing",
        dates: "2018 – 2021",
        summary:
          "Built, executed and scaled Wealthsimple’s lifecycle marketing strategy and function.",
        accomplishments: [
          "Grew the team from 1 to 8, including lifecycle marketers and engineers",
          "Grew messaging from 10M+ to 1B+ messages a year",
          "Expanded from a single product, Invest, to a multi-product function across three mobile apps",
          "Ran programs across acquisition, activation, adoption, retention, referrals and cross-sell",
          "Built the first version of TLDR, now billed as Canada’s most-read financial newsletter",
        ],
      },
    ],
  },
  {
    company: "Shopify",
    mark: "shopify",
    url: "https://shopify.com",
    roles: [
      {
        title: "Marketing Automation",
        dates: "2016 – 2018",
        summary: "Part of the early growth team.",
        accomplishments: [
          "Led and scaled the global marketing automation function from 100K to 650K merchants, across multiple languages and product lines",
          "Produced billions of emails a year across activation, adoption, retention, cross-sell and up-sell",
        ],
      },
    ],
  },
  {
    company: "Ariad Communications",
    roles: [
      {
        title: "Marketing Specialist, Digital Messaging",
        dates: "2014 – 2016",
      },
    ],
  },
  {
    company: "BlackBerry",
    mark: "blackberry",
    url: "https://blackberry.com",
    roles: [{ title: "Marketing Specialist, CRM", dates: "2013 – 2014" }],
  },
];
