import { projects, tagColors, initialCount } from "../../content/projects.js";
import { icons } from "./icons.js";
import { pageLink } from "./sections.js";
import { esc, each, withBold } from "./utils.js";

const tag = (name) =>
  `<span class="tag" style="background:var(--tag-${tagColors[name] ?? "gray"})">${esc(name)}</span>`;

const card = (p, index) => `
  <button class="card" type="button" data-index="${index}">
    <img src="${esc(p.image)}" alt="" loading="lazy">
    <div class="card-body">
      <div class="card-title">${icons.page}<span>${esc(p.title)}</span></div>
      <div class="tags">${each(p.tags, tag)}</div>
      <ul class="card-points">${each(p.highlights, (h) => `<li>${withBold(h)}</li>`)}</ul>
      <div class="card-date">${esc(p.date)}</div>
    </div>
  </button>`;

const details = (p) => `
  <img src="${esc(p.image)}" alt="">
  <h2>${esc(p.title)}</h2>
  <dl class="props">
    <dt>Date</dt><dd>${esc(p.date)}</dd>
    <dt>Context</dt><dd>${esc(p.context)}</dd>
    <dt>Stack</dt><dd class="tags">${each(p.tags, tag)}</dd>
  </dl>
  <h3>Approach</h3><p>${esc(p.approach)}</p>
  <h3>Data</h3><p>${esc(p.data)}</p>
  <h3>Results</h3><p>${esc(p.results)}</p>
  <h3>Links</h3><p>${each(p.links, (l) => pageLink(l.label, l.href))}</p>`;

export function renderProjects({ gallery, more, section }) {
  let expanded = false;

  const draw = () => {
    const list = expanded ? projects : projects.slice(0, initialCount);
    gallery.innerHTML = each(list, card);
    more.hidden = projects.length <= initialCount;
    more.textContent = expanded ? "Show less" : `Load ${projects.length - initialCount} more`;
  };

  more.addEventListener("click", () => {
    expanded = !expanded;
    draw();
    if (!expanded) section.scrollIntoView();
  });

  draw();
  return {
    onOpen: (handler) =>
      gallery.addEventListener("click", (e) => {
        const target = e.target.closest(".card");
        if (target) handler(projects[Number(target.dataset.index)]);
      }),
  };
}

/** Side panel that shows one project, like Notion's side peek. */
export function createPeek({ panel, dim, body, close }) {
  let returnFocus = null;

  const hide = () => {
    panel.classList.remove("is-open");
    dim.classList.remove("is-open");
    setTimeout(() => (panel.hidden = true), 230);
    returnFocus?.focus();
  };

  const show = (project) => {
    returnFocus = document.activeElement;
    body.innerHTML = details(project);
    panel.hidden = false;
    requestAnimationFrame(() => {
      panel.classList.add("is-open");
      dim.classList.add("is-open");
    });
    panel.scrollTop = 0;
    close.focus();
  };

  close.addEventListener("click", hide);
  dim.addEventListener("click", hide);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) hide();
  });

  return { show };
}

/** Rows for the artifact viewer's export. */
export const exportRows = () =>
  projects.map((p) => ({
    Project: p.title,
    Date: p.date,
    Context: p.context,
    Stack: p.tags.join(", "),
    Approach: p.approach,
    Data: p.data,
    Results: p.results,
    Links: p.links.map((l) => l.href).join(" "),
  }));
