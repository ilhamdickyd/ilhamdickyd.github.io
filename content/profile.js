// Page owner, intro, and everything in the left column.

export const profile = {
  name: "Ilham Dicky Darmawan",
  greeting: "Hi, I'm Ilham.",
  photo: "assets/images/profile.jpg",
  about: [
    "I graduated in data science from Universitas Airlangga and now build AI tools for the team at Omaha Investments. Before that, I researched low-resource speech generation at KAIST.",
    "I'm particularly interested in generative AI, and more recently in how it can help with climate and environmental challenges.",
    "In March 2027, I'll start the Apple Developer Academy in Batam.",
  ],
  lastUpdated: "December 2026",
};

// icon: one of the names in assets/js/icons.js
export const contact = [
  { icon: "mail", label: "ilham.dicky.darmawan@gmail.com" },
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ilhamdickyd" },
  { icon: "github", label: "GitHub", href: "https://github.com/ilhamdickyd" },
  { icon: "globe", label: "Portfolio", href: "https://portfolio-ilham.vercel.app" },
  { icon: "pin", label: "Surabaya, Indonesia" },
];

const CV = "https://portfolio-ilham.vercel.app/files/Ilham_Dicky_Darmawan_CV.pdf";

export const resume = [{ icon: "file", label: "View CV", href: CV }];

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript, JavaScript", "SQL", "R"] },
  { group: "Machine learning", items: ["PyTorch", "Hugging Face Transformers", "scikit-learn", "Pandas, NumPy"] },
  {
    group: "Speech and NLP",
    items: ["Whisper, Qwen3-ASR", "DiffWave, BigVGAN", "IndoBERT, Word2Vec"],
  },
  { group: "Web and mobile", items: ["FastAPI, Flask", "React, Next.js", "Node.js, Express", "Tailwind CSS, Leaflet", "Flutter, Android Studio"] },
  { group: "Data and tools", items: ["PostgreSQL, SQLite", "Playwright", "Google Sheets, Apps Script", "Google Colab", "Git"] },
];

export const leadership = [
  { title: "Vice President", org: "SCOLAH-UNAIR Mengajar", note: "6 departments, 100+ staff, 20+ programs" },
  { title: "Scholarship Mentor", org: "BSI Maslahat", note: "12 awardees, Nov 2026 to present" },
  { title: "Coding Mentor", org: "Timedoor Academy", note: "30+ students aged 8 to 17" },
];

export const honors = [
  {
    title: "Apple Developer Academy",
    text: "Selected for the 2027 cohort",
    note: "Infinite Learning, Batam, Aug 2026",
  },
  { title: "KAI-X Research Internship", text: "One of 22 from 2,000+ applicants", note: "KAIST, Mar 2026" },
  { title: "BSI Scholarship Talenta", text: "One of 98 from 1,000+ applicants", note: "BSI Maslahat, Nov 2025" },
];
