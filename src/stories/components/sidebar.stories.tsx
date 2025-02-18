import type { Meta, StoryObj } from "@storybook/react";

import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

const meta: Meta<typeof AppSidebar> = {
  component: AppSidebar,
};

export default meta;

type Story = StoryObj<typeof AppSidebar>;

export const Default: Story = {
  name: "Default",
  render: () => (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
    </SidebarProvider>
  ),
};
