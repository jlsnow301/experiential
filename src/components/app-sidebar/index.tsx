import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { FactoryIcon, LogOutIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ModeToggle } from "../theme-toggle";
import { MenuLink } from "./menu-link";

// These links share search params
const sharing = ["company", "chat"];

export function AppSidebar() {
  return (
    <Sidebar collapsible="none">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg">
              <div className="flex items-center gap-2">
                <Image
                  src="/assets/logo-white.svg"
                  className="invert-[0.8] dark:invert-0"
                  alt="logo"
                  width={20}
                  height={20}
                />
                <span className="font-semibold">Experiential AI</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <Suspense fallback={null}>
                {sharing.map((link) => (
                  <MenuLink key={link} pathname={link} />
                ))}
              </Suspense>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/industry">
                    <FactoryIcon className="text-muted-foreground" />
                    <span>Industry</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <ModeToggle />
          </SidebarMenuItem>
          <SidebarSeparator />
          <SidebarMenuItem>
            <SidebarMenuButton>
              <LogOutIcon />
              <Link href="/login">Logout</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
