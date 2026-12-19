import { marked } from "../vendor/marked.esm.js";
import { esc, each } from "./utils.js";

/**
 * A full page for a note or a story, written in Markdown.
 * crumbs: [{ label, href }], the last one is the current page.
 */
export async function renderDocPage(root, { crumbs, icon, title, props = [], file }) {
  root.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      ${crumbs.map((c, i) => `${i ? "<span>/</span>" : ""}<a href="${esc(c.href)}"${i === crumbs.length - 1 ? ' aria-current="page"' : ""}>${esc(c.label)}</a>`).join("")}
    </nav>
    <article class="doc">
      <div class="doc-icon" aria-hidden="true">${esc(icon)}</div>
      <h1>${esc(title)}</h1>
      ${props.length ? `<dl class="props">${each(props, ([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`)}</dl>` : ""}
      <div class="doc-body" id="doc-body"><p class="doc-loading">Loading…</p></div>
    </article>`;

  const body = root.querySelector("#doc-body");
  try {
    const response = await fetch(file);
    if (!response.ok) throw new Error(response.status);
    body.innerHTML = marked.parse(await response.text());
    body.querySelectorAll("img").forEach((img) => (img.loading = "lazy"));
    body.querySelectorAll("table").forEach((table) => {
      table.classList.add("table");
      table.insertAdjacentHTML("beforebegin", '<div class="table-wrap"></div>');
      table.previousElementSibling.append(table);
    });
  } catch {
    body.innerHTML = `<p class="doc-loading">This page could not be loaded. <a class="u-link" href="#">Back to the profile</a></p>`;
  }
}
