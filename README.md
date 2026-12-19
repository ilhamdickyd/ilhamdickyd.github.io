# ilhamdickyd.github.io

One-page profile: research, projects, notes, experience, and photos. Plain HTML, CSS, and JavaScript modules, served by GitHub Pages. No build step.

## Editing content

All text lives in `content/`. Edit a file there, commit, and push; the site updates in about a minute.

| What to change                                             | File                                                 |
| ---------------------------------------------------------- | ---------------------------------------------------- |
| Name, About, contact, CV links, skills, leadership, honors | `content/profile.js`                                 |
| Research entries and the results table                     | `content/research.js`                                |
| Project cards and project pages                            | `content/projects.js`                                |
| Learning notes (the Notes table)                           | `content/notes.js` and `content/notes/*.md`          |
| Experience and education                                   | `content/experience.js`                              |
| Outside work page: stories and photos                      | `content/outside-work.js` and `content/stories/*.md` |

## Adding things

- **Note**: write `content/notes/<slug>.md` in Markdown (headings, lists, tables, code, and images all work), then add an entry with the same slug to `content/notes.js`. It opens at `#notes/<slug>`.
- **What a note can hold**: headings, bold and italic, lists, tables, code, LaTeX math (`$x^2$` inline, `$$...$$` on its own lines), images with captions (`![Alt](path "Caption")`), callouts (`> 💡 Text`), links, PDFs shown in the page, Word/PowerPoint/Excel/LaTeX/notebook/ZIP files as download blocks, YouTube videos, and MP4 files. A PDF, file, or video link goes on a line of its own. See `content/notes/_template.md`.
- **Files in a note**: put them in `assets/files/notes/`.
- **Image in a note**: put it in `assets/images/notes/` and write `![Description](assets/images/notes/file.jpg)`.
- **Story**: write `content/stories/<slug>.md` and set `story` on the place in `content/outside-work.js`. It opens at `#stories/<slug>`.
- **Project**: add a cover to `assets/images/projects/`, gallery images to `assets/images/projects/gallery/`, then an entry to `content/projects.js` with its properties, overview, and sections (Background, How It Works, Challenges, Results or Key Features, What I Learned). A project opens in a centered window, and as a full page at `#projects/<id>`.
- **Logo**: add a square PNG to `assets/images/logos/` and set `logo` on the entry in `content/experience.js`. Without one, the initials of `logoName` are shown.
- **Photo**: add a JPEG to `assets/images/outside-work/`, then an entry with its width and height to `content/outside-work.js`.

## Structure

```
index.html            Page shell
content/              Text and data (notes/ and stories/ hold Markdown pages)
assets/css/           tokens, base, layout, components, outside-work, doc-page
assets/js/            main.js wires the modules together; one module per part of the page
assets/vendor/        marked (Markdown) and KaTeX (math), both MIT; not edited
assets/images/        cover, profile photo, projects, notes, logos, outside-work photos
assets/files/         files attached to notes (PDF, Word, and so on)
```

## Running locally

ES modules and Markdown pages need a local server:

```
python3 -m http.server
```

Then open http://localhost:8000.
