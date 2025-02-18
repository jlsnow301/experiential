import { capitalize } from "@/lib/string";
import { redirect } from "next/navigation";
import { ContextPopover } from "./popover";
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
 *    findBy="symbol"
 *    items={companies}
 *    label="name"
 *    redirectPath="/chat"
 *    title="company"
 *  />
 * )
 *
 * }
 * ```
 */
export async function ContextSelect<TObj extends Record<string, unknown>>(
  props: ContextSelectProps<TObj>,
) {
  const {
    currentKey,
    findBy,
    items,
    displayKey = false,
    label,
    redirectPath,
    title,
  } = props;

  let name = "Make a selection";
  if (currentKey) {
    const exists = items.find((item) => item[findBy] === currentKey);
    if (!exists) {
      redirect(redirectPath);
    }

    name = formatName(exists[label], displayKey && exists[findBy]);
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="font-bold text-white">{capitalize(title)}</span>

      <ContextPopover {...props} currentItem={name} />

      <span className="text-muted-foreground text-sm">
        This is the {title} that will be used for reference.
      </span>
    </div>
  );
}
