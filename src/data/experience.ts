export interface Experience {
  years: string;
  role: string;
  company: string;
  url: string;
  summary?: string;
}

export const experience: Experience[] = [
  {
    years: "2025 – Present",
    role: "Director of Lifecycle Marketing",
    company: "Relay",
    url: "https://relayfi.com",
  },
  {
    years: "2022",
    role: "Director of Lifecycle Marketing",
    company: "Homebase",
    url: "https://joinhomebase.com",
  },
  {
    years: "2018",
    role: "Head of Lifecycle Marketing",
    company: "Wealthsimple",
    url: "https://wealthsimple.com",
    summary:
      "Built the function from scratch and launched TLDR, which became one of Canada’s most-read newsletters.",
  },
  {
    years: "2016",
    role: "Marketing Automation",
    company: "Shopify",
    url: "https://shopify.com",
    summary: "Part of the original growth team, after the IPO.",
  },
  {
    years: "2013",
    role: "Marketing Specialist",
    company: "BlackBerry",
    url: "https://blackberry.com",
  },
];
