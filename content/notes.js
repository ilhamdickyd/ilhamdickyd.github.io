// Learning notes, newest first. Each note is a Markdown file in content/notes/.
// To add one: write content/notes/<slug>.md, then add an entry here.
// Images go in assets/images/notes/ and are written in Markdown as ![alt](assets/images/notes/file.jpg).

export const notes = [
  {
    slug: "vocoder-metrics",
    title: "Reading vocoder metrics: MCD, PESQ, and STOI",
    icon: "🎧",
    topic: "Speech",
    date: "Dec 2026",
  },
];

// Notion tag colors for topics. Any topic not listed is gray.
export const topicColors = {
  Speech: "pink",
  NLP: "purple",
  "Machine learning": "blue",
  Data: "green",
  Swift: "orange",
  Tools: "yellow",
};
