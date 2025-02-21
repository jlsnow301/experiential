import type { Meta, StoryObj } from "@storybook/react";

import { LoadingSpinner } from "@/components/loading-spinner";

const meta: Meta<typeof LoadingSpinner> = {
  component: LoadingSpinner,
};

export default meta;

type Story = StoryObj<typeof LoadingSpinner>;

export const Default: Story = {
  name: "Default",
  render: () => <LoadingSpinner />,
};
