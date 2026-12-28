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
      "Joined to build lifecycle marketing. Now scaling it alongside product growth.",
  },
  {
    company: "Homebase",
    mark: "homebase",
    url: "https://joinhomebase.com",
    dates: "Sep 2022 – Feb 2025",
    roles: ["Director, Lifecycle Marketing", "Consultant"],
    summary:
      "Came in as a consultant and stayed to build lifecycle marketing from zero. Also led an experimental product growth squad working on referrals, virality and acquisition for two audiences.",
  },
  {
    company: "Wealthsimple",
    mark: "wealthsimple",
    url: "https://wealthsimple.com",
    dates: "2018 – 2022",
    roles: ["Growth Product Manager", "Head of Lifecycle Marketing"],
    summary: (
      <>
        Started with one product and a team of one, then grew lifecycle
        marketing to eight people, three mobile apps and more than a billion
        messages a year, up from 10M+. Built the first version of{" "}
        <TextLink href="https://www.wealthsimple.com/en-ca/tldr">TLDR</TextLink>
        , now billed as Canada’s most-read financial newsletter. Later moved
        into product to lead two new growth functions: marketing technology and
        dotcom acquisition.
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
      "Joined the early growth team and led global marketing automation as it went from 100K merchants to 650K. Sent billions of emails a year, in several languages and across several product lines.",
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
