"use client";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import { redirect } from "next/navigation";
import { useState } from "react";
import type { ContextSelectProps } from "./types";
import { formatName } from "./utils";

type UniqueProps = {
  currentItem: string;
};

export function ContextPopover(props: ContextSelectProps & UniqueProps) {
  const { currentKey, displayKey, items, currentItem, redirectPath } = props;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          // biome-ignore lint/a11y/useSemanticElements: shut up biome
          role="combobox"
          className={cn(
            "w-full justify-between hover:bg-white dark:hover:bg-black",
            !currentKey && "text-muted-foreground",
          )}
          title={currentItem} // Tooltip added to display full name on hover
        >
          <span 
            className={cn("overflow-hidden·text-ellipsis·whitespace-nowrap")}
          >
              {/*·ellipsis·added·to·handle·long·names·*/}
            {currentItem}
          </span>
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command>
          <CommandInput placeholder="Search..." className="h-9" />
          <CommandList>
            <CommandEmpty>Nothing found.</CommandEmpty>
            <CommandGroup>
              {items.map((item) => (
                <CommandItem
                  key={item.symbol}
                  value={item.symbol}
                  onSelect={() => {
                    setIsOpen(false);
                    redirect(`${redirectPath}?q=${item.symbol}`);
                  }}
                >
                  {formatName(item.name, displayKey && item.symbol)}
                  <Check
                    className={cn(
                      "ml-auto",
                      item.symbol === currentKey ? "opacity-100" : "opacity-0",
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
