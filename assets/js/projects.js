import { projects, tagColors, initialCount } from "../../content/projects.js";
import { icons } from "./icons.js";
import { esc, each, withBold } from "./utils.js";

const tag = (name) =>
  `<span class="tag" style="background:var(--tag-${tagColors[name] ?? "gray"})">${esc(name)}</span>`;

const assetLink = (l) => `<a class="asset" href="${esc(l.href)}">${icons.page}<span>${esc(l.label)}</span></a>`;

const card = (p, index) => `
  <button class="card" type="button" data-index="${index}">
    <img src="${esc(p.image)}" alt="" loading="lazy">
    <div class="card-body">
      <div class="card-title">${icons.page}<span>${esc(p.title)}</span></div>
      <div class="tags">${each(p.tags.slice(0, 4), tag)}</div>
      <ul class="card-points">${each(p.highlights, (h) => `<li>${withBold(h)}</li>`)}</ul>
      <div class="card-date">${esc(p.date)}</div>
    </div>
  </button>`;

const property = (label, value) => (value ? `<dt>${esc(label)}</dt><dd>${value}</dd>` : "");

/** The full project: cover, properties, overview, sections, and gallery. */
export const projectPage = (p) => `
  <img class="project-cover" src="${esc(p.image)}" alt="">
  <div class="project-inner">
    <h1 class="project-title">${esc(p.title)}</h1>
    <dl class="props project-props">
      ${property("Timeline", esc(p.date))}
      ${property("Type", p.type && esc(p.type))}
      ${property("Role", p.role && esc(p.role))}
      ${property("Context", esc(p.context))}
      ${property("Outcome", esc(p.outcome))}
      ${property("Stack", `<div class="tags">${each(p.tags, tag)}</div>`)}
      ${property("Links", p.links.length && `<div class="assets">${each(p.links, assetLink)}</div>`)}
    </dl>
    <p class="project-overview">${esc(p.overview)}</p>
    ${each(
      p.sections,
      (s) => `
      <section class="project-section">
        <h2>${esc(s.heading)}</h2>
        ${s.text ? `<p>${esc(s.text)}</p>` : ""}
        ${s.points ? `<ul>${each(s.points, (x) => `<li>${esc(x)}</li>`)}</ul>` : ""}
        ${
          s.steps
            ? `<ol class="steps">${each(s.steps, ([label, text]) => `<li><b>${esc(label)}.</b> ${esc(text)}</li>`)}</ol>`
            : ""
        }
      </section>`,
    )}
    ${
      p.gallery.length
        ? `<section class="project-section"><h2>Gallery</h2>${each(
            p.gallery,
            (g) =>
              `<figure class="project-figure"><img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy"><figcaption>${esc(g.alt)}</figcaption></figure>`,
          )}</section>`
        : ""
    }
  </div>`;

export const findProject = (id) => projects.find((p) => p.id === id);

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

/** A centered window that shows one project, like Notion's center peek. */
export function createPeek({ panel, dim, body, close, expand }) {
  let returnFocus = null;
  let current = null;

  const hide = () => {
    panel.classList.remove("is-open");
    dim.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => (panel.hidden = true), 180);
    returnFocus?.focus();
  };

  const show = (project) => {
    current = project;
    returnFocus = document.activeElement;
    body.innerHTML = projectPage(project);
    panel.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => {
      panel.classList.add("is-open");
      dim.classList.add("is-open");
    });
    body.scrollTop = 0;
    close.focus();
  };

  close.addEventListener("click", hide);
  dim.addEventListener("click", hide);
  expand.addEventListener("click", () => {
    if (!current) return;
    const id = current.id;
    hide();
    location.hash = `projects/${id}`;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) hide();
  });

  return { show, hide };
}

/** Rows for the artifact viewer's export. */
export const exportRows = () =>
  projects.map((p) => ({
    Project: p.title,
    Timeline: p.date,
    Context: p.context,
    Outcome: p.outcome,
    Stack: p.tags.join(", "),
    Overview: p.overview,
    Links: p.links.map((l) => l.href).join(" "),
  }));
