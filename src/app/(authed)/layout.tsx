import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import type { PropsWithChildren } from "react";

export default function AuthedLayout(props: PropsWithChildren) {
  const { children } = props;

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <main className="flex flex-1 overflow-hidden bg-muted">{children}</main>
    </SidebarProvider>
  );
}
