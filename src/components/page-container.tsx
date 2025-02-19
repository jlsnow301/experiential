import type { PropsWithChildren } from "react";

/** Just a wrapper to create uniform page styles */
export function Page(props: PropsWithChildren) {
  const { children } = props;

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-hidden p-4">
      {children}
    </div>
  );
}

function PageHeader(props: PropsWithChildren) {
  const { children } = props;

  return <div className="flex items-center justify-between">{children}</div>;
}

Page.Header = PageHeader;

function PageTitle(props: PropsWithChildren) {
  const { children } = props;

  return (
    <h1 className="font-bold text-2xl text-gray-800 dark:text-gray-100">
      {children}
    </h1>
  );
}

Page.Title = PageTitle;

function PageContent(props: PropsWithChildren) {
  const { children } = props;

  return <div className="flex-1 overflow-hidden">{children}</div>;
}

Page.Content = PageContent;
