import type { ReactNode } from "react";

import type { CompanyMarkName } from "@/components/company-mark";
import { TextLink } from "@/components/text-link";

export interface Experience {
  company: string;
  mark?: CompanyMarkName;
  url?: string;
  dates: string;
  /** Newest first. */
  roles: string[];
  summary?: ReactNode;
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
      "I joined to build lifecycle marketing. These days I’m scaling that and product growth.",
  },
  {
    company: "Homebase",
    mark: "homebase",
    url: "https://joinhomebase.com",
    dates: "Sep 2022 – Feb 2025",
    roles: ["Director, Lifecycle Marketing", "Consultant"],
    summary:
      "I came in as a consultant and stayed to build lifecycle marketing from zero. Alongside that, I led an experimental product growth squad working on referrals, virality and acquisition for two audiences.",
  },
  {
    company: "Wealthsimple",
    mark: "wealthsimple",
    url: "https://wealthsimple.com",
    dates: "2018 – 2022",
    roles: ["Growth Product Manager", "Head of Lifecycle Marketing"],
    summary: (
      <>
        I started with one product and a team of one. By the time I became a
        product manager, lifecycle marketing was a team of eight covering three
        mobile apps, and we’d gone from 10M+ messages a year to more than a
        billion. Along the way I built the first version of{" "}
        <TextLink href="https://www.wealthsimple.com/en-ca/tldr">TLDR</TextLink>
        , now billed as Canada’s most-read financial newsletter. As a PM, I led
        two new growth functions: marketing technology and dotcom acquisition.
      </>
    ),
  },
  {
    company: "Shopify",
    mark: "shopify",
    url: "https://shopify.com",
    dates: "2016 – 2018",
    roles: ["Marketing Automation"],
    summary:
      "I was on the early growth team and led global marketing automation as it went from 100K merchants to 650K. It ran in several languages, across several product lines, and sent billions of emails a year.",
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
