/**
 * Views on one page, chosen by the URL hash:
 *   #outside-work       the photo page
 *   #projects/<id>      a project as a full page
 *   #notes/<slug>       a learning note
 *   #stories/<slug>     a travel story
 *   anything else       the profile (a hash like #projects scrolls to that section)
 */
export function startRouter({ views, outline, pages }) {
  const show = (name) => {
    for (const [key, element] of Object.entries(views)) element.hidden = key !== name;
    outline.hidden = name !== "home";
  };

  const route = () => {
    const hash = decodeURIComponent(location.hash.slice(1));
    const [section, slug] = hash.split("/");
    const page = slug ? pages[section]?.(slug) : null;

    if (page) {
      show("doc");
      document.title = page.title;
      window.scrollTo(0, 0);
      page.render(views.doc);
    } else if (hash === "outside-work") {
      show("outsideWork");
      document.title = "Outside work";
      window.scrollTo(0, 0);
    } else {
      show("home");
      document.title = pages.homeTitle;
      if (hash) document.getElementById(hash)?.scrollIntoView();
    }
  };

  window.addEventListener("hashchange", route);
  route();
}
