import { notes, topicColors } from "../../content/notes.js";
import { esc, each } from "./utils.js";

const topic = (name) =>
  `<span class="tag" style="background:var(--tag-${topicColors[name] ?? "gray"})">${esc(name)}</span>`;

const row = (n) => `
  <tr>
    <td><a class="db-title" href="#notes/${esc(n.slug)}"><span class="emoji" aria-hidden="true">${esc(n.icon)}</span><span>${esc(n.title)}</span></a></td>
    <td>${topic(n.topic)}</td>
    <td class="db-date">${esc(n.date)}</td>
  </tr>`;

/** Notes as a Notion-style table. Each title opens the note as its own page. */
export function renderNotes(root) {
  root.innerHTML = `
    <div class="table-wrap">
      <table class="db">
        <thead><tr><th>Name</th><th>Topic</th><th>Date</th></tr></thead>
        <tbody>${each(notes, row)}</tbody>
      </table>
    </div>`;
}

export const findNote = (slug) => notes.find((n) => n.slug === slug);
