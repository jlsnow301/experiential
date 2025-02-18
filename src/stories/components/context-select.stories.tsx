import type { Meta, StoryObj } from "@storybook/react";

import { ContextSelect } from "@/components/context-select";

const meta: Meta<typeof ContextSelect> = {
  component: ContextSelect,
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};

export default meta;

type Story = StoryObj<typeof ContextSelect>;

const dummyCompanies = [
  { symbol: "AAPL", name: "Apple Inc." },
  { symbol: "GOOG", name: "Google Inc." },
  { symbol: "MSFT", name: "Microsoft Corporation" },
  { symbol: "AMZN", name: "Amazon.com, Inc." },
  { symbol: "TSLA", name: "Tesla, Inc." },
];

export const Default: Story = {
  name: "Default",
  render: () => (
    <ContextSelect
      currentKey=""
      items={dummyCompanies}
      findBy="symbol"
      label="name"
      redirectPath="/chat"
      title="company"
    />
  ),
};

const industries = [
  { name: "Technology" },
  { name: "Healthcare" },
  { name: "Financial Services" },
  { name: "Retail and E-commerce" },
  { name: "Energy and Utilities" },
  { name: "Automotive" },
  { name: "Telecommunications" },
];

export const SingleKey: Story = {
  name: "Single Key",
  render: () => (
    <ContextSelect
      currentKey=""
      items={industries}
      findBy="name"
      label="name"
      redirectPath="/industry"
      title="industry"
    />
  ),
};
