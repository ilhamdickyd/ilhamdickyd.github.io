import { marked } from "../vendor/marked.esm.js";
import { esc } from "./utils.js";

/*
 * Markdown for notes and stories, with a few extras:
 *   $x^2$ and $$...$$          LaTeX math (KaTeX, loaded only when a page has math)
 *   [Report](file.pdf)          a PDF on its own line is shown in the page
 *   [Slides](file.docx)         Word, PowerPoint, Excel, LaTeX, ZIP: a file block to open or download
 *   [Demo](youtube link)        a YouTube video on its own line is embedded
 *   [Clip](file.mp4)            a video file on its own line plays in the page
 *   ![Alt](img.jpg "Caption")   an image with a caption underneath
 *   > 💡 Text                   a quote that starts with an emoji becomes a callout
 */

const FILE_TYPES = {
  doc: "Word document",
  docx: "Word document",
  ppt: "PowerPoint",
  pptx: "PowerPoint",
  xls: "Excel spreadsheet",
  xlsx: "Excel spreadsheet",
  csv: "CSV file",
  tex: "LaTeX source",
  zip: "ZIP archive",
  ipynb: "Jupyter notebook",
};

// ---------- math ----------

let katexReady = null;
const loadKatex = () => {
  if (window.katex) return Promise.resolve(window.katex);
  katexReady ??= new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "assets/vendor/katex/katex.min.css";
    document.head.append(css);
    const script = document.createElement("script");
    script.src = "assets/vendor/katex/katex.min.js";
    script.onload = () => resolve(window.katex);
    script.onerror = reject;
    document.head.append(script);
  });
  return katexReady;
};

/** Take math out before Markdown runs, so underscores and backslashes survive. Code is left alone. */
function protectMath(source) {
  const math = [];
  const keep = (tex, display) => `@@MATH${math.push({ tex, display }) - 1}@@`;
  const parts = source.split(/(```[\s\S]*?```|`[^`\n]*`)/);
  const out = parts.map((part, i) => {
    if (i % 2) return part; // code block or inline code
    return part
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => `\n\n${keep(tex.trim(), true)}\n\n`)
      .replace(/(^|[^\\$])\$([^\s$](?:[^$\n]*?[^\s$])?)\$(?!\d)/g, (_, before, tex) => before + keep(tex, false));
  });
  return { text: out.join(""), math };
}

async function renderMath(root, math) {
  if (!math.length) return;
  const katex = await loadKatex();
  root.innerHTML = root.innerHTML.replace(/@@MATH(\d+)@@/g, (_, i) => {
    const { tex, display } = math[Number(i)];
    try {
      const html = katex.renderToString(tex, { displayMode: display, throwOnError: false });
      return display ? `<div class="math-block">${html}</div>` : html;
    } catch {
      return `<code>${esc(tex)}</code>`;
    }
  });
  // A display formula alone in a paragraph should not sit inside <p>.
  root.querySelectorAll("p > .math-block:only-child").forEach((block) => block.parentElement.replaceWith(block));
}

// ---------- blocks ----------

const extension = (href) => href.split(/[?#]/)[0].split(".").pop().toLowerCase();

const youtubeId = (href) => {
  const match = href.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/);
  return match?.[1];
};

const fileIcon = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M4 1.5h5l3 3v10H4z"/><path d="M9 1.5v3h3"/></svg>`;

/** A paragraph that holds only one link can become an embed or a file block. */
function upgradeLoneLinks(root) {
  root.querySelectorAll("p").forEach((p) => {
    const link = p.querySelector(":scope > a:only-child");
    if (!link || p.textContent.trim() !== link.textContent.trim()) return;
    const href = link.getAttribute("href");
    const label = link.textContent.trim();
    const type = extension(href);
    let html = null;

    if (type === "pdf") {
      html = `
        <figure class="embed embed-pdf">
          <iframe src="${esc(href)}#view=FitH" title="${esc(label)}" loading="lazy"></iframe>
          <figcaption><a class="asset" href="${esc(href)}" target="_blank" rel="noopener">${fileIcon}<span>${esc(label)}</span></a><span>PDF</span></figcaption>
        </figure>`;
    } else if (FILE_TYPES[type]) {
      html = `
        <a class="file-block" href="${esc(href)}" download>
          ${fileIcon}
          <span class="file-name">${esc(label)}</span>
          <span class="file-type">${FILE_TYPES[type]}</span>
        </a>`;
    } else if (youtubeId(href)) {
      html = `
        <figure class="embed embed-video">
          <iframe src="https://www.youtube-nocookie.com/embed/${youtubeId(href)}" title="${esc(label)}" loading="lazy" allowfullscreen></iframe>
          <figcaption>${esc(label)}</figcaption>
        </figure>`;
    } else if (["mp4", "webm", "mov"].includes(type)) {
      html = `
        <figure class="embed">
          <video src="${esc(href)}" controls preload="metadata"></video>
          <figcaption>${esc(label)}</figcaption>
        </figure>`;
    }
    if (html) p.outerHTML = html;
  });
}

/** An image alone in a paragraph becomes a figure; its title, or else its alt text, is the caption. */
function upgradeImages(root) {
  root.querySelectorAll("p > img:only-child").forEach((img) => {
    const p = img.parentElement;
    if (p.textContent.trim()) return;
    const caption = img.getAttribute("title") || img.getAttribute("alt") || "";
    img.removeAttribute("title");
    img.loading = "lazy";
    p.outerHTML = `<figure class="figure">${img.outerHTML}${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}</figure>`;
  });
}

/** "> 💡 Text" becomes a Notion-style callout. */
function upgradeCallouts(root) {
  root.querySelectorAll("blockquote").forEach((quote) => {
    const first = quote.querySelector("p");
    const match = first?.innerHTML.match(/^(\p{Extended_Pictographic}\uFE0F?)\s*/u);
    if (!match) return;
    first.innerHTML = first.innerHTML.slice(match[0].length);
    quote.outerHTML = `<div class="callout callout-note"><span class="callout-icon" aria-hidden="true">${match[1]}</span><div>${quote.innerHTML}</div></div>`;
  });
}

function finishLinksAndTables(root) {
  root.querySelectorAll('a[href^="http"]').forEach((a) => {
    a.target = "_blank";
    a.rel = "noopener";
  });
  root.querySelectorAll("table").forEach((table) => {
    table.classList.add("table");
    table.insertAdjacentHTML("beforebegin", '<div class="table-wrap"></div>');
    table.previousElementSibling.append(table);
  });
}

/** Render Markdown into an element, with math, embeds, files, figures, and callouts. */
export async function renderMarkdown(root, source) {
  const { text, math } = protectMath(source);
  root.innerHTML = marked.parse(text);
  await renderMath(root, math);
  upgradeLoneLinks(root);
  upgradeImages(root);
  upgradeCallouts(root);
  finishLinksAndTables(root);
}
