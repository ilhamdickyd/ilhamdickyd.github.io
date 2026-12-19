import { profile, contact, resume, skills, leadership, honors } from "../../content/profile.js";
import { icons } from "./icons.js";
import { esc, each } from "./utils.js";

const iconRow = ({ icon, label, href, download }) => {
  const text = href
    ? `<a class="u-link" href="${esc(href)}"${download ? " download" : ""}>${esc(label)}</a>`
    : `<span>${esc(label)}</span>`;
  return `<div class="icon-row">${icons[icon] ?? ""}${text}</div>`;
};

const block = (id, title, body) => `<div class="block" id="${id}"><h3>${esc(title)}</h3>${body}</div>`;

export function renderSidebar(root) {
  root.innerHTML = `
    <img class="photo" src="${esc(profile.photo)}" alt="Portrait of ${esc(profile.name)}">
    ${block("contact", "Contact", each(contact, iconRow))}
    ${block("resume", "Resume", each(resume, iconRow))}
    ${block(
      "skills",
      "Skills",
      `<div class="box">${each(
        skills,
        (s) =>
          `<span class="label" style="background:var(--tag-blue)">${esc(s.group)}</span>` +
          `<ul>${each(s.items, (item) => `<li>${esc(item)}</li>`)}</ul>`,
      )}</div>`,
    )}
    ${block(
      "leadership",
      "Leadership",
      `<div class="box">${each(
        leadership,
        (l) =>
          `<span class="label" style="background:var(--tag-green)">${esc(l.title)}</span>` +
          `<p>${esc(l.org)}<small>${esc(l.note)}</small></p>`,
      )}</div>`,
    )}
    ${block(
      "honors",
      "Honors",
      `<div class="box">${each(
        honors,
        (h) =>
          `<span class="label" style="background:var(--tag-gray)">${esc(h.title)}</span>` +
          `<p>${esc(h.text)}<small>${esc(h.note)}</small></p>`,
      )}</div>`,
    )}`;
}

/**
 * Keep the sidebar in view: it scrolls with the page until its bottom reaches
 * the bottom of the window, then stays there while the right column continues.
 */
export function keepSidebarInView(sidebar) {
  const gap = 24;
  const update = () => {
    const top = Math.min(gap, window.innerHeight - sidebar.offsetHeight - gap);
    sidebar.style.setProperty("--sidebar-top", `${top}px`);
  };
  new ResizeObserver(update).observe(sidebar);
  window.addEventListener("resize", update);
  update();
}
