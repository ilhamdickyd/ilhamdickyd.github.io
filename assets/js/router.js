/**
 * Two views on one page: the profile and the "Outside work" subpage.
 * #outside-work shows the subpage; any other hash shows the profile.
 */
export function startRouter({ home, subpage, outline, titles }) {
  const route = () => {
    const onSubpage = location.hash === "#outside-work";
    home.hidden = onSubpage;
    subpage.hidden = !onSubpage;
    outline.hidden = onSubpage;
    document.title = onSubpage ? titles.subpage : titles.home;

    if (onSubpage) {
      window.scrollTo(0, 0);
    } else if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  };

  window.addEventListener("hashchange", route);
  route();
}
