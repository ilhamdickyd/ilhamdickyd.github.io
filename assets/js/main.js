import { profile } from "../../content/profile.js";
import { experience, education } from "../../content/experience.js";
import { renderSidebar, keepSidebarInView } from "./sidebar.js";
import { renderIntro, renderResearch, renderFooter } from "./sections.js";
import { renderProjects, createPeek, exportRows } from "./projects.js";
import { renderTimeline } from "./timeline.js";
import { renderOutsideWork } from "./outside-work.js";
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
renderFooter($("footer"));

// Projects and their side panel
const peek = createPeek({ panel: $("peek"), dim: $("peek-dim"), body: $("peek-body"), close: $("peek-close") });
renderProjects({ gallery: $("gallery"), more: $("more"), section: $("projects") }).onOpen(peek.show);

// Outline and the subpage
renderOutline($("outline"), [
  { id: "research", title: "Research" },
  { id: "projects", title: "Projects" },
  { id: "experience", title: "Experience" },
  { id: "education", title: "Education" },
  { id: "life", title: "Life" },
]);
renderOutsideWork($("outside-work-photos"));
startRouter({
  home: $("home"),
  subpage: $("outside-work"),
  outline: $("outline"),
  titles: { home: profile.name, subpage: "Outside work" },
});

// Lets the Claude artifact viewer export the project list. Ignored elsewhere.
window.addEventListener("claude:export", (e) => e.detail.setRows("#gallery", exportRows()));
