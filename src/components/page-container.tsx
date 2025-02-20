import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

type Props = Partial<{
  className: string;
}> &
  PropsWithChildren;

/** Just a wrapper to create uniform page styles */
export function Page(props: Props) {
  const { children, className } = props;

  return (
    <div
      className={cn(
        "flex flex-1 flex-col gap-4 overflow-hidden p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

function PageHeader(props: Props) {
  const { children, className } = props;

  return (
    <div className={cn("flex justify-between", className)}>{children}</div>
  );
}

Page.Header = PageHeader;

function PageTitle(props: Props) {
  const { children, className } = props;

  return (
    <h1
      className={cn(
        "flex-1 font-bold text-2xl text-secondary-foreground",
        className,
      )}
    >
      {children}
    </h1>
  );
}

Page.Title = PageTitle;

function PageContent(props: Props) {
  const { children, className } = props;

  return (
    <div className="flex flex-1 justify-center overflow-hidden">
      <div className={cn("flex w-1/2", className)}>{children}</div>
    </div>
  );
}

Page.Content = PageContent;
