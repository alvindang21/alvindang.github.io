import type { CompanyMarkName } from "@/components/company-mark";

export interface Experience {
  company: string;
  mark?: CompanyMarkName;
  url?: string;
  dates: string;
  /** Newest first. */
  roles: string[];
  summary?: string;
}

export const experience: Experience[] = [
  {
    company: "Relay",
    mark: "relay",
    url: "https://relayfi.com",
    dates: "Mar 2025 – Present",
    roles: [
      "Senior Director, Lifecycle Marketing",
      "Director, Lifecycle Marketing",
    ],
    summary:
      "Started by building lifecycle marketing. Now scaling it and product growth.",
  },
  {
    company: "Homebase",
    mark: "homebase",
    url: "https://joinhomebase.com",
    dates: "Sep 2022 – Feb 2025",
    roles: ["Director, Lifecycle Marketing", "Consultant"],
    summary:
      "Built and scaled lifecycle marketing from 0 to 1. Led an experimental product growth squad at the same time, tackling referrals, virality and acquisition across two audiences.",
  },
  {
    company: "Wealthsimple",
    mark: "wealthsimple",
    url: "https://wealthsimple.com",
    dates: "2018 – 2022",
    roles: ["Growth Product Manager", "Head of Lifecycle Marketing"],
    summary:
      "Built, executed and scaled the lifecycle marketing strategy and function, growing the team from 1 to 8 and messaging from 10M+ to 1B+ messages a year. Expanded from a single product, Invest, to a multi-product function across three mobile apps. Built the first version of TLDR, now billed as Canada’s most-read financial newsletter. Then led two new product growth functions: marketing technology and dotcom acquisition.",
  },
  {
    company: "Shopify",
    mark: "shopify",
    url: "https://shopify.com",
    dates: "2016 – 2018",
    roles: ["Marketing Automation"],
    summary:
      "Part of the early growth team. Led and scaled the global marketing automation function from 100K to 650K merchants, across multiple languages and product lines. Produced billions of emails a year.",
  },
  {
    company: "Ariad Communications",
    dates: "2014 – 2016",
    roles: ["Marketing Specialist, Digital Messaging"],
  },
  {
    company: "BlackBerry",
    mark: "blackberry",
    url: "https://blackberry.com",
    dates: "2013 – 2014",
    roles: ["Marketing Specialist, CRM"],
  },
];
