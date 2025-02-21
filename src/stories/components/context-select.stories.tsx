import { ContextSelect } from "@/components/context-select";
import { SelectorSkeleton } from "@/components/context-select/skeleton";
import type { Meta, StoryObj } from "@storybook/react";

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
    <div className="flex flex-col space-y-8">
      <ContextSelect
        currentKey=""
        items={dummyCompanies}
        redirectPath="/chat"
        title="company"
      />
      <SelectorSkeleton title="company" />
    </div>
  ),
};
