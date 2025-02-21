export type Section = {
  title: string;
  key: string;
  description: string;
  content?: string;
};

export const sections: readonly Section[] = [
  {
    title: "Business Imperative",
    key: "businessImperative",
    description: "What drives the company to exist?",
  },
  {
    title: "Key Risks",
    key: "keyRisks",
    description: "Factors that could threaten the company's existence.",
  },
  {
    title: "Financial Insights",
    key: "financialInsights",
    description: "An overview of the company's financial performance.",
  },
  {
    title: "Key People",
    key: "keyPeople",
    description: "Identified leadership in the company.",
  },
  {
    title: "SWOT Analysis",
    key: "swotAnalysis",
    description:
      "The company's Strengths, Weaknesses, Opportunities, and Threats.",
  },
];
