"use client";

import { capitalize } from "@/lib/string";
import { BuildingIcon, MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SidebarMenuButton, SidebarMenuItem } from "../ui/sidebar";

type Props = {
  pathname: string;
};

const iconMap = {
  chat: MessageCircleIcon,
  company: BuildingIcon,
};

/** A client component that lets us persist searchparams between menu links */
export function MenuLink(props: Props) {
  const { pathname } = props;

  const Icon = iconMap[pathname as keyof typeof iconMap];

  // No need for huge strings here
  const currentKey = useSearchParams()?.get("q")?.slice(0, 6);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild>
        <Link
          className="flex items-center"
          href={{
            pathname,
            search: currentKey ? `q=${currentKey}` : undefined,
          }}
        >
          {Icon && <Icon className="text-muted-foreground" />}
          <span>{capitalize(pathname)}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
