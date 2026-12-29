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
      "Joined to build lifecycle marketing for a banking platform used by small businesses. Now scaling it alongside product growth.",
  },
  {
    company: "Homebase",
    mark: "homebase",
    url: "https://joinhomebase.com",
    dates: "Sep 2022 – Feb 2025",
    roles: ["Director, Lifecycle Marketing", "Consultant"],
    summary:
      "Came in as a consultant and stayed to build lifecycle marketing from scratch. Also led an experimental product growth team that tested new ways to bring in customers, including referrals.",
  },
  {
    company: "Wealthsimple",
    mark: "wealthsimple",
    url: "https://wealthsimple.com",
    dates: "2018 – 2022",
    roles: ["Growth Product Manager", "Head of Lifecycle Marketing"],
    summary: (
      <>
        Took lifecycle marketing from a team of one to a team of eight, and from
        more than 10 million messages a year to more than a billion. Helped
        start{" "}
        <TextLink href="https://www.wealthsimple.com/en-ca/tldr">TLDR</TextLink>
        , now billed as Canada’s most-read financial newsletter. Later moved
        into product to lead two new functions, one for marketing technology and one
        for bringing in customers through the website.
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
      "Joined the early growth team and scaled its automated email from 100,000 merchants to 650,000, across several languages and products.",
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
