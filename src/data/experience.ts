export interface Experience {
  company: string;
  role: string;
  years: string;
  url?: string;
  summary?: string;
}

export const experience: Experience[] = [
  {
    company: "Relay",
    role: "Senior Director, Lifecycle Marketing",
    years: "2025 – Present",
    url: "https://relayfi.com",
  },
  {
    company: "Homebase",
    role: "Director, Lifecycle Marketing",
    years: "2022 – 2025",
    url: "https://joinhomebase.com",
    summary: "Started as a consultant.",
  },
  {
    company: "Wealthsimple",
    role: "Growth Product Manager, previously Head of Lifecycle Marketing",
    years: "2018 – 2022",
    url: "https://wealthsimple.com",
    summary:
      "Built the lifecycle marketing function from the ground up, and the first version of TLDR, now billed as Canada’s most-read financial newsletter.",
  },
  {
    company: "Shopify",
    role: "Marketing Automation",
    years: "2016 – 2018",
    url: "https://shopify.com",
    summary: "Joined the early growth team.",
  },
  {
    company: "Ariad Communications",
    role: "Marketing Specialist, Digital Messaging",
    years: "2014 – 2016",
  },
  {
    company: "BlackBerry",
    role: "Marketing Specialist, CRM",
    years: "2013 – 2014",
    url: "https://blackberry.com",
  },
];
