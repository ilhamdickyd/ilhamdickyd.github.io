# ilhamdickyd.github.io

One-page profile: research, projects, experience, and photos. Plain HTML, CSS, and JavaScript modules, served by GitHub Pages. No build step.

## Editing content

All text lives in `content/`. Edit a file there, commit, and push; the site updates in about a minute.

| What to change                                             | File                      |
| ---------------------------------------------------------- | ------------------------- |
| Name, About, contact, CV links, skills, leadership, honors | `content/profile.js`      |
| Research entries and the results table                     | `content/research.js`     |
| Project cards and their side panels                        | `content/projects.js`     |
| Experience and education                                   | `content/experience.js`   |
| Photos on the Outside work page                            | `content/outside-work.js` |

## Adding things

- **Project**: add an image to `assets/images/projects/`, then an entry to `content/projects.js`.
- **Logo**: add a square PNG to `assets/images/logos/` and set `logo` on the entry in `content/experience.js`. Without one, the initials of `logoName` are shown.
- **Photo**: add a JPEG to `assets/images/outside-work/`, then an entry with its width and height to `content/outside-work.js`.

## Structure

```
index.html            Page shell
content/              Text and data
assets/css/           tokens, base, layout, components, outside-work
assets/js/            main.js wires the modules together; one module per part of the page
assets/images/        cover, profile photo, project images, logos, photos
```

## Running locally

ES modules need a local server:

```
python3 -m http.server
```

Then open http://localhost:8000.
