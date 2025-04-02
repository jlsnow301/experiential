export type DropDownItem = {
  name: string;
  symbol: string;
};

export type ContextSelectProps = {
  /** The current key of the selected item */
  currentKey: string;
  /** List of items to display in the dropdown */
  items: DropDownItem[];
  /** Redirect to this url on failure */
  redirectPath: string;
  /** Label and description of the selector */
  title: string;
  /** Displays key and label in the dropdown, formatted as "key - label" */
  displayKey?: true;
};
