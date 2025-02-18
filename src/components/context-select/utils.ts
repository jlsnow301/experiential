/** Util function to format a name if there is given. */
export function formatName(label: unknown, findBy: unknown) {
  if (typeof label !== "string") {
    return "";
  }

  let name = "";
  if (findBy && typeof findBy === "string") {
    name += `${findBy} - `;
  }

  name += label;

  return name;
}
