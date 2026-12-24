// Experience and education, newest first.
// logo: a file in assets/images/logos/. Without one, the initials of logoName are shown.
// links: proof for the entry. A link that starts with # opens a page on this site, such as a project.

const SITE = "https://portfolio-ilham.vercel.app";

export const experience = [
  {
    role: "AI Automation & Research Analyst",
    org: "Omaha Investments, Surabaya",
    date: "Sep 2026 to present",
    logo: "assets/images/logos/omaha.png",
    logoName: "Omaha Investments",
    points: [
      "Developed Transcriber using Qwen3-ASR and Whisper, reducing transcription errors by up to 45% compared with a single model in internal testing",
      "Built The Omaha News, an internal dashboard using FastAPI and React for following, analyzing, and sharing news on Indonesian listed companies",
      "Built E-paper Archive with Playwright and Google Drive, replacing manual screenshots with high-resolution PDFs",
    ],
    links: [
      { label: "Transcriber", href: "#projects/transcriber" },
      { label: "The Omaha News", href: "#projects/omaha-news" },
      { label: "E-paper Archive", href: "#projects/epaper-archive" },
    ],
  },
  {
    role: "Scholarship Mentor",
    org: "BSI Maslahat",
    date: "Nov 2026 to present",
    logo: "assets/images/logos/bsi-maslahat.png",
    logoName: "BSI",
    points: [
      "Mentor 12 awardees in the BSI Scholarship Unggulan 2026 program",
      "Built Squad Tracker, which follows each mentee's attendance, assignments, and monthly progress",
    ],
    links: [{ label: "Squad Tracker", href: "#projects/squad-tracker" }],
  },
  {
    role: "Research Intern",
    org: "STATHT Lab, KAIST, Daejeon",
    date: "Jul to Aug 2026",
    logo: "assets/images/logos/kaist.png",
    logoName: "KAIST",
    points: [
      "Researched the application of mathematics in diffusion models",
      "Fine-tuned a DiffWave vocoder on 4.94 hours of Indonesian-Korean speech data",
      "Improved PESQ by 36.4% and reduced MCD by 28.2% over the pretrained model",
    ],
    links: [
      { label: "Report", href: "#projects/diffwave-bigvgan" },
      { label: "Certificate", href: `${SITE}/images/certifications/kaix-research-internship.jpg` },
    ],
  },
  {
    role: "Coding Mentor",
    org: "Timedoor Academy, Sidoarjo",
    date: "Jul 2025 to Jun 2026",
    logo: "assets/images/logos/timedoor.png",
    logoName: "Timedoor Academy",
    points: ["Mentored 30+ students aged 8 to 17 in Python, JavaScript, and Scratch"],
    links: [{ label: "Certificate", href: `${SITE}/images/certifications/timedoor-coding-teacher.jpg` }],
  },
  {
    role: "Automation Intern",
    org: "BPS Kota Kediri",
    date: "Jan 2025",
    logo: "assets/images/logos/bps.png",
    logoName: "BPS",
    points: [
      "Started Replyline, a WhatsApp bot that sends one question to a contact list and records each reply automatically",
    ],
    links: [
      { label: "Replyline", href: "#projects/replyline" },
    ],
  },
  {
    role: "Vice President",
    org: "SCOLAH-UNAIR Mengajar",
    date: "Mar 2024 to Mar 2025",
    logo: "assets/images/logos/scolah.png",
    logoName: "SCOLAH",
    points: ["Coordinated 6 departments and 100+ staff across 20+ programs"],
    links: [{ label: "Certificate", href: `${SITE}/images/certifications/scolah-vice-president.jpg` }],
  },
];

export const education = [
  {
    role: "Universitas Airlangga",
    org: "Bachelor of Science in Data Science",
    date: "Aug 2022 to Nov 2026",
    logo: "assets/images/logos/unair.png",
    logoName: "UNAIR",
    points: [
      "GPA: 3.53/4.00",
      "Thesis: Academic Stress Classification with IndoBERT",
      "Courses: Machine Learning, Natural Language Processing, Data Mining, Database Systems, Data Visualization",
    ],
    links: [{ label: "Thesis", href: "#projects/academic-stress-indobert" }],
  },
  {
    role: "Sungkyunkwan University",
    org: "Virtual Short Program in Artificial Intelligence",
    date: "Sep to Dec 2026",
    logo: "assets/images/logos/skku.png",
    logoName: "SKKU",
    points: ["Completed two credit-bearing online courses: Mathematics for AI: Beginner, and AI and Storytelling"],
    links: [{ label: "Certificates", href: `${SITE}/files/certificates/Sungkyunkwan_AI_Certificates.pdf` }],
  },
];
