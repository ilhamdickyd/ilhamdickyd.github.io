// Line icons, 16x16 unless noted. Add new ones here and refer to them by name in content/.

const svg = (body, viewBox = "0 0 16 16", width = 1.4) =>
  `<svg viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="${width}" aria-hidden="true">${body}</svg>`;

export const icons = {
  mail: svg('<rect x="1.5" y="3" width="13" height="10" rx="1.5"/><path d="M2 4l6 5 6-5"/>'),
  link: svg('<path d="M6.5 9.5l3-3M7 4.5l1.5-1.5a2.8 2.8 0 014 4L11 8.5M9 11.5L7.5 13a2.8 2.8 0 01-4-4L5 7.5"/>'),
  pin: svg('<path d="M8 14.5s5-4.3 5-8a5 5 0 00-10 0c0 3.7 5 8 5 8z"/><circle cx="8" cy="6.5" r="1.8"/>'),
  file: svg('<path d="M4 1.5h5l3 3v10H4z"/><path d="M9 1.5v3h3M6 8h4M6 10.5h4"/>'),
  download: svg('<path d="M8 2v8M4.5 7L8 10.5 11.5 7M3 13.5h10"/>'),
  page: svg('<path d="M4 1.5h5l3 3v10H4z"/><path d="M9 1.5v3h3"/>', "0 0 16 16", 1.3),
  globe: svg(
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3z"/>',
    "0 0 24 24",
    1.6,
  ),
};
