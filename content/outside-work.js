// The "Outside work" page: one block per place, each with an optional story and photos.
// story: a Markdown file in content/stories/, opened as its own page.
// width and height are each photo's pixel size, used to balance the columns.

export const page = { title: "Outside work", icon: "🧭" };

export const places = [
  {
    name: "South Korea 🇰🇷",
    story: { slug: "korea-2026", title: "Seven weeks at KAIST", icon: "✈️" },
    photos: [
      { file: "library.jpg", width: 787, height: 1400 },
      { file: "tower.jpg", width: 1400, height: 934 },
      { file: "korail.jpg", width: 1050, height: 1400 },
      { file: "pond.jpg", width: 1400, height: 1050 },
      { file: "sevit.jpg", width: 1400, height: 1050 },
      { file: "sign.jpg", width: 1400, height: 788 },
      { file: "hall.jpg", width: 1400, height: 788 },
      { file: "haeundae.jpg", width: 1400, height: 1050 },
      { file: "namsan.jpg", width: 1400, height: 934 },
      { file: "park.jpg", width: 1400, height: 934 },
      { file: "beach.jpg", width: 1400, height: 1050 },
    ],
  },
];
