const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Escape text for safe use inside HTML. */
export const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

/** Escape text, then turn **word** into bold. */
export const withBold = (value) => esc(value).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

/** Render a list with a template and join the results. */
export const each = (items = [], render) => items.map(render).join("");

/** Short mark for a logo fallback: "KAIST" stays "KAIST", "Omaha Investments" becomes "OI". */
export const initials = (name = "") => {
  if (/^[A-Z]{2,6}$/.test(name)) return name;
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
};
