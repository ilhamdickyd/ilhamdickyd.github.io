import { esc, each } from "./utils.js";

/** Right-edge outline: one line per section, with a menu on hover. */
export function renderOutline(root, sections) {
  const link = (s) => `<a href="#${s.id}" data-id="${s.id}" aria-label="${esc(s.title)}"></a>`;
  const item = (s) => `<a href="#${s.id}" data-id="${s.id}">${esc(s.title)}</a>`;
  root.innerHTML = each(sections, link) + `<div class="outline-menu">${each(sections, item)}</div>`;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        root.querySelectorAll("a").forEach((a) => a.classList.toggle("is-active", a.dataset.id === entry.target.id));
      }
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  sections.forEach((s) => observer.observe(document.getElementById(s.id)));
}
