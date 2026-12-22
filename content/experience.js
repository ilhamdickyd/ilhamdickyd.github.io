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
      "Built Transcriber, which cut transcription errors by up to 45% in internal testing",
      "Built The Omaha News, an internal dashboard for news on Indonesian listed companies",
      "Built E-paper Archive, which saves each daily newspaper edition to Google Drive",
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
      "Built Squad Tracker to follow each awardee's monthly progress",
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
      "Fine-tuned a DiffWave vocoder for low-resource text-to-speech",
      "Improved PESQ by 36.4% and reduced MCD by 28.2% over the pretrained model",
    ],
    links: [
      { label: "DiffWave vs. BigVGAN Vocoder", href: "#projects/diffwave-bigvgan" },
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
      "Started Replyline, a WhatsApp survey bot built with Node.js",
      "Built a dashboard of new investor trends from KSEI reports",
    ],
    links: [
      { label: "Replyline", href: "#projects/replyline" },
      { label: "KSEI Investor Dashboard", href: "#projects/ksei-dashboard" },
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
    links: [
      { label: "Mathematics for AI", href: `${SITE}/images/certifications/sungkyunkwan-mathematics-for-ai.jpg` },
      { label: "AI and Storytelling", href: `${SITE}/images/certifications/sungkyunkwan-ai-and-storytelling.jpg` },
    ],
  },
];
