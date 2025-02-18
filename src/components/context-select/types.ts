type StringKey<TObj> = {
  [K in keyof TObj]: TObj[K] extends string ? K : never;
}[keyof TObj];

export type ContextSelectProps<TObj extends Record<string, unknown>> = {
  /** The current key of the selected item */
  currentKey: string;
  /** Prop name to search for in items. Must be a string! */
  findBy: StringKey<TObj>;
  /** List of items to display in the dropdown */
  items: TObj[];
  /** Prop name in items to display in the dropdown */
  label: StringKey<TObj>;
  /** Redirect to this url on failure */
  redirectPath: string;
  /** Label and description of the selector */
  title: string;
  /** Displays key and label in the dropdown, formatted as "key - label" */
  displayKey?: true;
};
