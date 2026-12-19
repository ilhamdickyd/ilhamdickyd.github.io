import { profile } from "../../content/profile.js";
import { experience, education } from "../../content/experience.js";
import { renderSidebar, keepSidebarInView } from "./sidebar.js";
import { renderIntro, renderResearch, renderFooter } from "./sections.js";
import { renderProjects, createPeek, exportRows, findProject, projectPage } from "./projects.js";
import { renderTimeline } from "./timeline.js";
import { renderOutsideWork } from "./outside-work.js";
import { renderNotes, findNote } from "./notes.js";
import { renderDocPage } from "./doc-page.js";
import { places } from "../../content/outside-work.js";
import { renderOutline } from "./outline.js";
import { startRouter } from "./router.js";

const $ = (id) => document.getElementById(id);

// Profile
$("page-title").textContent = profile.greeting;
renderSidebar($("sidebar"));
keepSidebarInView($("sidebar"));
renderIntro($("intro"));
renderResearch($("research-list"));
renderTimeline($("experience-list"), experience);
renderTimeline($("education-list"), education);
renderNotes($("notes-list"));
renderFooter($("footer"));

// Projects and their side panel
const peek = createPeek({
  panel: $("peek"),
  dim: $("peek-dim"),
  body: $("peek-body"),
  close: $("peek-close"),
  expand: $("peek-expand"),
});
renderProjects({ gallery: $("gallery"), more: $("more"), section: $("projects") }).onOpen(peek.show);

// Outline and the subpage
renderOutline($("outline"), [
  { id: "research", title: "Research" },
  { id: "projects", title: "Projects" },
  { id: "notes", title: "Notes" },
  { id: "experience", title: "Experience" },
  { id: "education", title: "Education" },
  { id: "life", title: "Life" },
]);
renderOutsideWork($("outside-work-photos"));
const home = { label: profile.name, href: "#" };

startRouter({
  views: { home: $("home"), outsideWork: $("outside-work"), doc: $("doc-page") },
  outline: $("outline"),
  pages: {
    homeTitle: profile.name,
    projects: (id) => {
      const project = findProject(id);
      if (!project) return null;
      return {
        title: project.title,
        render: (root) => {
          root.innerHTML = `
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="#projects">${profile.name}</a><span>/</span>
              <a href="#projects/${project.id}" aria-current="page">${project.title}</a>
            </nav>
            <article class="project-full">${projectPage(project)}</article>`;
        },
      };
    },
    notes: (slug) => {
      const note = findNote(slug);
      if (!note) return null;
      return {
        title: note.title,
        render: (root) =>
          renderDocPage(root, {
            crumbs: [
              { ...home, href: "#notes" },
              { label: note.title, href: `#notes/${note.slug}` },
            ],
            icon: note.icon,
            title: note.title,
            props: [
              ["Topic", note.topic],
              ["Date", note.date],
            ],
            file: `content/notes/${note.slug}.md`,
          }),
      };
    },
    stories: (slug) => {
      const story = places.map((p) => p.story).find((s) => s?.slug === slug);
      if (!story) return null;
      return {
        title: story.title,
        render: (root) =>
          renderDocPage(root, {
            crumbs: [
              home,
              { label: "Outside work", href: "#outside-work" },
              { label: story.title, href: `#stories/${slug}` },
            ],
            icon: story.icon,
            title: story.title,
            file: `content/stories/${slug}.md`,
          }),
      };
    },
  },
});

// Lets the Claude artifact viewer export the project list. Ignored elsewhere.
window.addEventListener("claude:export", (e) => e.detail.setRows("#gallery", exportRows()));
