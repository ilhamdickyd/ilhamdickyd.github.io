// Projects shown in the gallery, in display order.
// highlights: short card bullets; **text** renders bold.

export const projects = [
  {
    id: "transcriber",
    title: "Transcriber",
    date: "Nov 2026 to present",
    context: "Omaha Investments, internal",
    image: "assets/images/projects/transcriber.jpg",
    tags: ["Python", "Speech recognition", "FastAPI", "React"],
    highlights: [
      "Splits recordings at **natural pauses**",
      "**Qwen3-ASR** transcribes, **Whisper** flags disagreements",
      "Errors down **14%** in Mandarin and up to **45%** in Indonesian",
    ],
    approach:
      "Recordings are cut at natural pauses. Qwen3-ASR writes the transcript, Whisper transcribes the same passages, and lines where they disagree are flagged. Claude corrects names and terms against a glossary. Language is detected per segment.",
    data: "Four models compared on a Mandarin interview with human subtitles: error rates 12.7% to 13.1%. Whisper caught 40% of Qwen3-ASR's mistakes.",
    results:
      "Errors down 14% in Mandarin and up to 45% in Indonesian against a single model, in internal testing. Disagreement on English and Korean segments: 87% to 5%.",
    links: [
      {
        label: "Write-up and demo",
        href: "https://portfolio-ilham.vercel.app/projects/transcriber",
      },
    ],
  },
  {
    id: "diffwave-bigvgan",
    title: "DiffWave vs. BigVGAN Vocoder",
    date: "Aug 2026",
    context: "KAIST, STATHT Lab",
    image: "assets/images/projects/diffwave-bigvgan.jpg",
    tags: ["Python", "PyTorch", "Speech synthesis"],
    highlights: [
      "Fine-tuned from an **LJSpeech** checkpoint",
      "**4.94 hours** of Indonesian-Korean speech",
      "PESQ **+36.4%**, MCD **−28.2%**",
    ],
    approach:
      "Fine-tuned from an LJSpeech checkpoint, saving every epoch on a free Colab GPU. Reference-implementation defaults.",
    data: "Indonesian-Korean speech, 2,009 clips.",
    results: "MCD 5.820 to 4.180 dB, PESQ 1.701 to 2.320, STOI 0.872 to 0.925.",
    links: [
      {
        label: "Research report",
        href: "https://portfolio-ilham.vercel.app/files/Projects/Comparative_Evaluation_of_DiffWave_and_BigVGAN_Vocoders_for_Fine-tuned_Text-to-Speech_Synthesis_with_Limited_Training_Data.pdf",
      },
      {
        label: "Write-up",
        href: "https://portfolio-ilham.vercel.app/projects/diffwave-bigvgan-vocoder",
      },
    ],
  },
  {
    id: "omaha-news",
    title: "The Omaha News",
    date: "Sep 2026 to present",
    context: "Omaha Investments, internal",
    image: "assets/images/projects/omaha-news.jpg",
    tags: ["Python", "FastAPI", "React", "SQLite"],
    highlights: [
      "Syncs articles **five times a day**",
      "Groups articles on one event into a **story**",
      "**Ask AI** answers only from its own database, with sources",
    ],
    approach:
      "Copies a Google Sheet of articles into its own database five times a day. Articles on one event are grouped into a story and turned into a WhatsApp digest. Ask AI answers only from the database, with numbered sources.",
    data: "90 to 220 articles per working day; about 9% mention covered companies.",
    results: "Morning briefing and digest for the research team.",
    links: [
      {
        label: "Write-up and demo",
        href: "https://portfolio-ilham.vercel.app/projects/omaha-news",
      },
    ],
  },
  {
    id: "replyline",
    title: "Replyline",
    date: "Jan 2025 to Dec 2026",
    context: "Started at BPS Kota Kediri",
    image: "assets/images/projects/replyline.jpg",
    tags: ["Node.js", "Express", "SQLite", "React"],
    highlights: [
      'Counts "1", "1." or "satu" as **one answer**',
      "Unclear replies wait for **review**",
      "Paced sending with a **daily cap** and opt-out",
    ],
    approach:
      'Two to nine answers per survey. "1", "1." or "satu" count as one answer; unclear replies wait for review. Sending is paced and capped daily; "stop" opts out.',
    data: "Built from how BPS invited survey helpers: one message at a time, tracked in a spreadsheet.",
    results: "Every count comes from one definition, and a test checks each number against its list.",
    links: [
      {
        label: "Write-up and demo",
        href: "https://portfolio-ilham.vercel.app/projects/replyline",
      },
    ],
  },
  {
    id: "squad-tracker",
    title: "Squad Tracker",
    date: "Nov 2026 to present",
    context: "BSI Scholarship mentoring",
    image: "assets/images/projects/squad-tracker.jpg",
    tags: ["Google Sheets", "Apps Script"],
    highlights: [
      "Tracks classes, mentoring, tasks, and quizzes **by month**",
      "**Lateness** from each session's start time",
      "A file per awardee, **refreshed every 15 minutes**",
    ],
    approach:
      "Tracks classes, mentoring, reflections, tasks, and quizzes by month. Lateness comes from each session's start time; replacement tasks match the missed session by date. Checks its own data sources.",
    data: "Program attendance data and form responses.",
    results: "A read-only progress file for each awardee, refreshed every 15 minutes.",
    links: [
      {
        label: "Write-up and demo",
        href: "https://portfolio-ilham.vercel.app/projects/squad-tracker",
      },
    ],
  },
  {
    id: "epaper-archive",
    title: "E-paper Archive",
    date: "Nov to Dec 2026",
    context: "Omaha Investments, internal",
    image: "assets/images/projects/epaper-archive.jpg",
    tags: ["Python", "Playwright", "FastAPI", "Google Drive API"],
    highlights: [
      "Saves a page only when **three checks** agree",
      "Retries after **15 min, 1 h, and 3 h**",
      "**117 editions** archived",
    ],
    approach:
      "A page is saved only when the page counter, image load, and a pixel check agree. Blank editions fail; retries after 15 min, 1 h, and 3 h. Rebuilt from five services into one process.",
    data: "A check of 105 archived PDFs found two editions with blank pages.",
    results: "117 editions archived, June to December 2026.",
    links: [
      {
        label: "Write-up and demo",
        href: "https://portfolio-ilham.vercel.app/projects/epaper-archive",
      },
    ],
  },
  {
    id: "bsi-insight",
    title: "BSI Insight",
    date: "May 2026",
    context: "Personal project",
    image: "assets/images/projects/bsi-insight.jpg",
    tags: ["React", "FastAPI", "PostgreSQL", "Transformers"],
    highlights: [
      "**8,927 reviews** from **146 branches**",
      "Fine-tuned **Transformer** for informal Indonesian",
      "Alerts for **one-star** reviews and spikes",
    ],
    approach:
      "Reviews scraped per branch into PostgreSQL. A Transformer fine-tuned on domain data labels sentiment and topics in informal Indonesian, checked against star ratings.",
    data: "8,927 reviews. Google Maps keeps about five months, so sync timing decides what is kept.",
    results: "One dashboard with alerts for one-star reviews and negative spikes.",
    links: [
      {
        label: "Write-up",
        href: "https://portfolio-ilham.vercel.app/projects/bsi-insight",
      },
    ],
  },
  {
    id: "flywise-predict",
    title: "FlyWise Prediction",
    date: "Jun 2025",
    context: "Machine Learning course",
    image: "assets/images/projects/flywise-predict.jpg",
    tags: ["Python", "scikit-learn", "Flask"],
    highlights: [
      "**824,019** records, 195,965 duplicates removed",
      "Five tree-based models compared",
      "**Random Forest**, test R² **0.855**",
    ],
    approach:
      "Random Forest, ExtraTrees, CatBoost, XGBoost, and LightGBM compared. Tuning lowered the scores, so defaults stayed.",
    data: "824,019 records from Kaggle, 195,965 duplicates removed.",
    results: "Random Forest, test R² 0.855.",
    links: [
      {
        label: "Write-up",
        href: "https://portfolio-ilham.vercel.app/projects/flywise-predict",
      },
    ],
  },
  {
    id: "hybrid-summarization",
    title: "Hybrid Summarization",
    date: "Jun 2025",
    context: "Research project",
    image: "assets/images/projects/hybrid-summarization.jpg",
    tags: ["Python", "BART", "TextRank"],
    highlights: [
      "**TextRank** picks key sentences for **BART-Large**",
      "109 NLP articles from ScienceDirect",
      "ROUGE-1 **0.448** with TextRank",
    ],
    approach:
      "TextRank selects key sentences as a guide for a fine-tuned BART-Large; the output is passed through BART again. A HierGNN variant was also tested.",
    data: "109 NLP articles from ScienceDirect.",
    results: "ROUGE-1: 0.343 base, 0.433 fine-tuned, 0.448 with TextRank. ROUGE-2 0.114, ROUGE-L 0.211.",
    links: [
      {
        label: "Write-up",
        href: "https://portfolio-ilham.vercel.app/projects/hybrid-summarization",
      },
    ],
  },
  {
    id: "fake-news-detection",
    title: "Fake News Detection",
    date: "Jan 2025",
    context: "Data Mining course",
    image: "assets/images/projects/fake-news-detection.jpg",
    tags: ["Python", "Word2Vec", "CatBoost"],
    highlights: [
      "**Word2Vec** embeddings with **SMOTE**",
      "954 real and 310 fake articles",
      "**CatBoost**, 95.7% balanced accuracy",
    ],
    approach:
      "Cleaning, lemmatization, Word2Vec embeddings, SMOTE. Linear SVM, Random Forest, and CatBoost compared on balanced accuracy.",
    data: "954 real articles from seven sources and 310 from seven fake news sites.",
    results: "CatBoost 95.7% balanced accuracy (Random Forest 91.9%, SVM 87.6%). 36 of 39 fake articles caught.",
    links: [
      {
        label: "Write-up",
        href: "https://portfolio-ilham.vercel.app/projects/fake-news-detection",
      },
    ],
  },
  {
    id: "indonesia-province-clustering",
    title: "Indonesia Province Clustering",
    date: "Jun 2025",
    context: "Course project, team of five",
    image: "assets/images/projects/indonesia-province-clustering.jpg",
    tags: ["Python", "scikit-learn", "Next.js", "Leaflet"],
    highlights: [
      "BPS data, **2010 to 2023**",
      "**K-Means**, silhouette peak at seven clusters",
      "Seven profiles on a **Leaflet** map",
    ],
    approach:
      "My part: standardization and K-Means. Elbow suggested three clusters; silhouette peaked at seven. The dashboard is my follow-up.",
    data: "BPS data 2010 to 2023, five datasets merged.",
    results: "Seven profiles, silhouette 0.423.",
    links: [
      {
        label: "Code",
        href: "https://github.com/ilhamdickyd/indonesia-province-clustering",
      },
      {
        label: "Dashboard",
        href: "https://dashboard-klaster-provinsi.vercel.app/",
      },
    ],
  },
  {
    id: "ksei-dashboard",
    title: "KSEI Investor Dashboard",
    date: "Jan 2025",
    context: "BPS internship",
    image: "assets/images/projects/ksei-dashboard.jpg",
    tags: ["Next.js", "TypeScript"],
    highlights: [
      "Figures extracted from **PDF reports**",
      "Monthly trends, growth, and volatility",
      "**4.3 million** new investors in 2024",
    ],
    approach:
      "Figures extracted from PDF reports and checked by hand. Monthly trends, growth and volatility, and category comparison.",
    data: "KSEI reports, 2021 to 2024.",
    results:
      "4.3 million new investors in 2024. Government bonds grew fastest (58.61%); C-BEST most volatile (41.34%).",
    links: [
      {
        label: "Code",
        href: "https://github.com/ilhamdickyd/ksei-dashboard",
      },
      {
        label: "Dashboard",
        href: "https://ksei-dashboard.vercel.app/",
      },
    ],
  },
];

// Notion tag colors. Any tag not listed is gray.
export const tagColors = {
  Python: "blue",
  TypeScript: "blue",
  React: "blue",
  PyTorch: "orange",
  "scikit-learn": "orange",
  FastAPI: "green",
  "Node.js": "green",
  "Google Sheets": "green",
  Leaflet: "green",
  SQLite: "purple",
  PostgreSQL: "purple",
  Playwright: "red",
  "Google Drive API": "yellow",
  "Apps Script": "yellow",
  CatBoost: "yellow",
  Transformers: "pink",
  BART: "pink",
  "Speech recognition": "pink",
  "Speech synthesis": "pink",
  TextRank: "brown",
  Word2Vec: "brown",
};

// Cards shown before "Load more".
export const initialCount = 6;
