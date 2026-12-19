import { places } from "../../content/outside-work.js";
import { esc, each } from "./utils.js";

const PHOTO_DIR = "assets/images/outside-work/";
const NARROW = window.matchMedia("(max-width: 900px)");

/**
 * Split photos into columns of near-equal height. Tries many orders with a
 * fixed seed (so the layout is the same on every visit) and keeps the best.
 */
function balance(photos, columnCount) {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let best = null;

  for (let attempt = 0; attempt < 3000; attempt++) {
    const order = attempt === 0 ? photos : [...photos].sort(() => random() - 0.5);
    const columns = Array.from({ length: columnCount }, () => ({ height: 0, photos: [] }));
    for (const photo of order) {
      const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a));
      shortest.photos.push(photo);
      shortest.height += photo.height / photo.width;
    }
    const heights = columns.map((c) => c.height);
    const spread = Math.max(...heights) - Math.min(...heights);
    if (!best || spread < best.spread) best = { spread, columns };
  }
  return best.columns;
}

const image = (p) =>
  `<img src="${PHOTO_DIR}${esc(p.file)}" width="${p.width}" height="${p.height}" alt="" loading="lazy">`;

function draw(root) {
  const columnCount = NARROW.matches ? 2 : 4;
  root.innerHTML = each(
    places,
    (place) => `
    <div class="place">${esc(place.name)}</div>
    ${
      place.story
        ? `<p class="place-story"><a class="page-link" href="#stories/${esc(place.story.slug)}"><span class="emoji" aria-hidden="true">${esc(place.story.icon)}</span><span>${esc(place.story.title)}</span></a></p>`
        : ""
    }
    <div class="photos">
      ${each(balance(place.photos, columnCount), (col) => `<div class="photo-col">${each(col.photos, image)}</div>`)}
    </div>`,
  );
}

export function renderOutsideWork(root) {
  draw(root);
  NARROW.addEventListener("change", () => draw(root));
}
