import type { Meta, StoryObj } from "@storybook/react";

import Page from "@/app/(authed)/chat/page";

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
  name: "Chat Page",
};
