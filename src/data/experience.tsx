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
      "Joined to build lifecycle marketing for a banking platform used by small businesses. Now also working on product growth: how those businesses find the product, start using it and stay.",
  },
  {
    company: "Homebase",
    mark: "homebase",
    url: "https://joinhomebase.com",
    dates: "Sep 2022 – Feb 2025",
    roles: ["Director, Lifecycle Marketing", "Consultant"],
    summary:
      "Started as a consultant and stayed to build lifecycle marketing from scratch. Also led an experimental product growth team that tested referrals and other ways to bring in customers.",
  },
  {
    company: "Wealthsimple",
    mark: "wealthsimple",
    url: "https://wealthsimple.com",
    dates: "2018 – 2022",
    roles: ["Growth Product Manager", "Head of Lifecycle Marketing"],
    summary: (
      <>
        Built the lifecycle marketing team from one person to eight, including
        engineers. Expanded its work from one product to several, and from more
        than 10 million messages a year to more than a billion. Helped start{" "}
        <TextLink href="https://www.wealthsimple.com/en-ca/tldr">TLDR</TextLink>
        , which Wealthsimple calls Canada’s most-read financial newsletter. Then
        moved into product management to lead marketing technology, including
        experiments and measurement, and customer growth through the website.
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
      "Joined the early growth team and led automated marketing worldwide. Expanded its reach from 100,000 merchants to 650,000, across several languages and products.",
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
