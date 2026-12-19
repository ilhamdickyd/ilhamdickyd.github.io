import { esc, each, initials } from "./utils.js";
import { pageLink } from "./sections.js";

const fallback = (name) => {
  const mark = initials(name);
  const size = mark.length > 3 ? " is-long" : "";
  return `<div class="logo-fallback${size}" aria-hidden="true">${esc(mark)}</div>`;
};

const logo = (e) =>
  e.logo ? `<img class="logo" src="${esc(e.logo)}" alt="" data-name="${esc(e.logoName)}">` : fallback(e.logoName);

const entry = (e) => `
  <div class="entry">
    ${logo(e)}
    <div>
      <b>${esc(e.role)}</b>
      <div class="entry-org">${esc(e.org)}</div>
      <div class="entry-date">${esc(e.date)}</div>
      <ul>${each(e.points, (p) => `<li>${esc(p)}</li>`)}</ul>
      ${e.links ? `<div class="entry-links">${each(e.links, (l) => pageLink(l.label, l.href))}</div>` : ""}
    </div>
  </div>`;

/** If a logo file is missing, show the organization's initials instead. */
const useInitialsWhenMissing = (img) => {
  const swap = () => img.insertAdjacentHTML("afterend", fallback(img.dataset.name)) || img.remove();
  if (img.complete && img.naturalWidth === 0) swap();
  else img.addEventListener("error", swap, { once: true });
};

export function renderTimeline(root, entries) {
  root.innerHTML = each(entries, entry);
  root.querySelectorAll("img.logo").forEach(useInitialsWhenMissing);
}
