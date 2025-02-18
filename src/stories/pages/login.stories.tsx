import type { Meta, StoryObj } from "@storybook/react";

import Page from "@/app/(unauthed)/login/page";

const meta: Meta<typeof Page> = {
  component: Page,
  parameters: {
    nextjs: {
      appDirectory: true,
    },
  },
};

export default meta;

type Story = StoryObj<typeof Page>;

export const Default: Story = {
  name: "Login Page",
};
