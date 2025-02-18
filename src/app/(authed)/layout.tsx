import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import type { PropsWithChildren } from "react";

export default function AuthedLayout(props: PropsWithChildren) {
  const { children } = props;

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <main className="flex max-h-svh w-full flex-col overflow-hidden bg-[url('/assets/DashboardImage.webp')] bg-center bg-cover">
        {children}
      </main>
    </SidebarProvider>
  );
}
