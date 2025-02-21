import { notFound } from "next/navigation";
import { ContextPopover } from "./popover";
import { ContextWrapper } from "./text-labels";
import type { ContextSelectProps } from "./types";
import { formatName } from "./utils";

/**
 * ## Context Select
 * Modular dropdown component to be used in server components.
 *
 * Basically allows you to use a dropdown to search without needing a form or
 * zod validation (it's server side, and redirects if the item doesn't exist).
 *
 * Caveat: It's requires a lot of props to get going.
 * @see [types](./types.ts) for more information.
 *
 * @example
 * ```tsx
 * const companies = [
 * { symbol: "AAPL", name: "Apple" },
 * { symbol: "GOOG", name: "Google" },
 * { symbol: "MSFT", name: "Microsoft" },
 * ];
 *
 * function SomeComponent(){
 * const currentCompany = (await searchParams)?.q ?? ""  // this gets what "q" is in the url
 *
 * return (
 *  <ContextSelect
 *    currentKey={currentCompany}
 *    items={companies}
 *    redirectPath="/chat"
 *    title="company"
 *  />
 * )
 *
 * }
 * ```
 */
export async function ContextSelect(props: ContextSelectProps) {
  const { currentKey, items, displayKey = false, title } = props;

  let name = "Make a selection";
  if (currentKey) {
    const exists = items.find((item) => item.symbol === currentKey);
    if (!exists) notFound();

    name = formatName(exists.name, displayKey && exists.symbol);
  }

  return (
    <ContextWrapper title={title}>
      <ContextPopover {...props} currentItem={name} />
    </ContextWrapper>
  );
}
