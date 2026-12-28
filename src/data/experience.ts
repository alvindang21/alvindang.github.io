export interface Experience {
  company: string;
  url: string;
  years?: string;
  role?: string;
  summary?: string;
}

export const experience: Experience[] = [
  {
    company: "Relay",
    url: "https://relayfi.com",
    years: "2025 – Present",
  },
  {
    company: "Homebase",
    url: "https://joinhomebase.com",
  },
  {
    company: "Wealthsimple",
    url: "https://wealthsimple.com",
    summary:
      "Built the lifecycle marketing function from the ground up, and the first version of TLDR, now billed as Canada’s most-read financial newsletter.",
  },
  {
    company: "Shopify",
    url: "https://shopify.com",
  },
  {
    company: "BlackBerry",
    url: "https://blackberry.com",
  },
];
