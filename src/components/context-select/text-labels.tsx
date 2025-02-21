import { capitalize } from "@/lib/string";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  title: string;
};

export function ContextWrapper(props: Props) {
  const { children, title } = props;

  return (
    <div className="flex w-[300px] flex-col gap-2">
      <span className="font-bold text-gray-800 dark:text-gray-100">
        {capitalize(title)}
      </span>
      {children}
      <span className="text-muted-foreground text-sm">
        This is the {title} that will be used for reference.
      </span>
    </div>
  );
}
