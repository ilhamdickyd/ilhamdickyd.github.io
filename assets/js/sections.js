import { profile } from "../../content/profile.js";
import { research } from "../../content/research.js";
import { icons } from "./icons.js";
import { esc, each } from "./utils.js";

// Section buttons under the About callout. href is an id on the page.
const NAV = [
  ["Research", "#research"],
  ["Projects", "#projects"],
  ["Notes", "#notes"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Resume", "#resume"],
  ["Honors", "#honors"],
  ["Life", "#life"],
];

// Links to other sites open in a new tab; links that start with # stay on this page.
export const pageLink = (label, href) => {
  const external = /^https?:/.test(href) ? ' target="_blank" rel="noreferrer"' : "";
  return `<a class="page-link" href="${esc(href)}"${external}>${icons.page}<span>${esc(label)}</span></a>`;
};

export function renderIntro(root) {
  root.innerHTML = `
    <div class="callout">
      ${icons.globe}
      <div>
        <h3>About</h3>
        ${each(profile.about, (p) => `<p>${esc(p)}</p>`)}
      </div>
    </div>
    <nav class="page-nav" aria-label="Sections">
      ${each(NAV, ([label, href]) => `<a href="${href}">${label}</a>`)}
    </nav>`;
}

const table = ({ head, rows }) => `
  <div class="table-wrap"><table class="table">
    <thead><tr>${each(head, (h) => `<th>${esc(h)}</th>`)}</tr></thead>
    <tbody>${each(rows, (r) => `<tr>${each(r, (c) => `<td>${esc(c)}</td>`)}</tr>`)}</tbody>
  </table></div>`;

export function renderResearch(root) {
  root.innerHTML = each(
    research,
    (r) => `
    <article class="paper">
      <h3>${esc(r.title)}</h3>
      <p class="meta">${esc(r.meta)}</p>
      ${r.points ? `<ul class="bullets">${each(r.points, (p) => `<li>${esc(p)}</li>`)}</ul>` : ""}
      ${r.table ? table(r.table) : ""}
      ${each(r.links, (l) => pageLink(l.label, l.href))}
    </article>`,
  );
}

export function renderFooter(root) {
  root.textContent = `Last updated ${profile.lastUpdated}`;
}
