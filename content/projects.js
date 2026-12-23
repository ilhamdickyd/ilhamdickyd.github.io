// Projects, in display order. The same facts as the portfolio write-ups, shorter and more technical.
// highlights: card bullets, **text** renders bold.
// sections: shown in the project window in this order: The problem, What I did, Results.
//   Each section has text, points (a bullet list), steps ([label, text] pairs, numbered), or a mix.
// gallery: images shown at the end of the project window.
// type: Research, Software, or Analytics, the same categories as the portfolio.

const G = "assets/images/projects/gallery/";
const PORTFOLIO = "https://portfolio-ilham.vercel.app/projects/";
const REPORT = "https://portfolio-ilham.vercel.app/files/reports/DiffWave_BigVGAN_Vocoder_Report.pdf";

const THESIS =
  "https://portfolio-ilham.vercel.app/files/reports/Academic_Stress_Classification_IndoBERT_LIWC_Report.pdf";

export const projects = [
  {
    id: "transcriber",
    title: "Transcriber",
    date: "Nov 2026 to present",
    type: "Software",
    role: "ML and full-stack developer",
    context: "Internal tool for the research team at Omaha Investments",
    outcome: "Up to 45% fewer transcription errors than a single model, in internal testing",
    image: "assets/images/projects/transcriber.jpg",
    tags: ["Python", "Speech recognition", "FastAPI", "React", "SQLite"],
    highlights: [
      "Handles recordings that **switch languages**",
      "**Qwen3-ASR** transcribes, **Whisper** checks",
      "Up to **45%** fewer errors than a single model",
    ],
    overview:
      "A transcription app for the research team at Omaha Investments. It covers shareholder meetings, public expose sessions, and interviews in Indonesian, English, Mandarin, and Korean.",
    sections: [
      {
        heading: "The problem",
        text: "The team needs its meetings in writing. Most transcription services I found were paid, and a single meeting can include more than one language.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Split the audio",
            "Voice activity detection removes silence and cuts the recording at natural pauses, into segments of up to 25 seconds.",
          ],
          [
            "Detected the language per segment",
            "An early version assumed one language per recording, so an English presentation with a Korean Q&A came out in Indonesian.",
          ],
          [
            "Paired two models",
            "Four models scored nearly the same on a Mandarin interview, so I compared their mistakes instead. Whisper caught 40% of Qwen3-ASR's errors, against 11% and 13% for the others.",
          ],
          [
            "Corrected and translated",
            "Claude compares both versions, corrects names and terms with a glossary, and adds an Indonesian translation.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Up to 45% fewer errors than a single model, in internal testing",
          "Lines where the two models disagree are marked for review",
        ],
      },
    ],
    gallery: [
      {
        src: G + "transcriber-1.jpg",
        alt: "The front page of Transcriber",
      },
      {
        src: G + "transcriber-2.jpg",
        alt: "A transcript page with the waveform, where blue marks show the lines to listen to",
      },
      {
        src: G + "transcriber-3.jpg",
        alt: "Marked lines with Whisper's version and Claude's corrections next to the translation",
      },
    ],
    links: [{ label: "Write-up", href: PORTFOLIO + "transcriber" }],
  },
  {
    id: "diffwave-bigvgan",
    title: "DiffWave vs. BigVGAN Vocoder",
    date: "Aug 2026",
    type: "Research",
    role: "Research intern",
    context: "KAI-X Research Internship, STATHT Lab, KAIST",
    outcome: "PESQ up 36.4% and MCD down 28.2% over the pretrained model",
    image: "assets/images/projects/diffwave-bigvgan.jpg",
    tags: ["Python", "PyTorch", "Speech synthesis", "Google Colab"],
    highlights: [
      "**Diffusion model** applied to speech synthesis",
      "**4.94 hours** of Indonesian-Korean speech",
      "PESQ **+36.4%**, MCD **−28.2%** over the pretrained model",
    ],
    overview:
      "My research internship project at KAIST's Department of Mathematical Sciences. I learned how mathematics is applied in diffusion models, then fine-tuned DiffWave and compared it with BigVGAN.",
    sections: [
      {
        heading: "The problem",
        text: "DiffWave is often trained on LJSpeech, around 24 hours of speech. I had less than five, so I tested how well it could perform with limited data.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Worked through the equations",
            "I started with DDPM (Ho et al., 2020), covering the forward process, the reverse process, and the noise-prediction objective.",
          ],
          [
            "Moved to audio",
            "DiffWave keeps that objective, replaces the U-Net with dilated convolutions, and is conditioned on a mel-spectrogram.",
          ],
          [
            "Prepared the data",
            "2,009 files split into 1,607 for training, 200 for validation, and 202 for testing.",
          ],
          [
            "Fine-tuned the model",
            "About 5,000 steps from an LJSpeech checkpoint on a free Colab GPU, with a checkpoint saved every 100 steps.",
          ],
          [
            "Evaluated the output",
            "The pretrained and fine-tuned models were compared with BigVGAN's output using MCD, PESQ, and STOI.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "MCD from 5.820 to 4.180 dB, PESQ from 1.701 to 2.320, STOI from 0.872 to 0.925",
          "The scores measure similarity to BigVGAN, and there was no listening test",
        ],
      },
    ],
    gallery: [
      { src: G + "diffwave-bigvgan-1.jpg", alt: "The first page of the research report" },
      { src: G + "diffwave-bigvgan-2.jpg", alt: "MCD, PESQ, and STOI for the pretrained and fine-tuned models" },
    ],
    links: [
      { label: "Research report", href: REPORT },
      { label: "Write-up", href: PORTFOLIO + "diffwave-bigvgan-vocoder" },
    ],
  },
  {
    id: "academic-stress-indobert",
    title: "Academic Stress Classification with IndoBERT",
    date: "Sep 2026",
    type: "Research",
    role: "Researcher",
    context: "Undergraduate thesis, Universitas Airlangga",
    outcome: "F1-score of 77.17% on 415 held-out tweets",
    image: "assets/images/projects/academic-stress.jpg",
    tags: ["Python", "PyTorch", "IndoBERT", "Transformers"],
    highlights: [
      "**50,400** tweets collected, **36,355** after cleaning",
      "**2,071** labeled by three annotators, Fleiss' Kappa **0.8268**",
      "F1-score of **77.17%** with IndoBERT",
    ],
    overview:
      "My undergraduate thesis. I collected tweets about university life in Indonesia and trained a model to recognize which ones express academic stress.",
    sections: [
      {
        heading: "The problem",
        text: "Research on academic stress among Indonesian students was still limited. Psychology studies also link distress to using \"I\" and negative words more often, so I tested whether these two signals would help IndoBERT.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Collected the tweets",
            "50,400 tweets from August 2024 to July 2025, using the keywords kuliah, matkul, dosen, IPK, and UKT.",
          ],
          [
            "Cleaned the data",
            "Rules removed duplicates, ads, and unrelated posts, and I checked the unclear ones by hand.",
          ],
          [
            "Labeled a sample",
            "Three annotators followed written guidelines, giving 893 stress and 1,178 non-stress tweets.",
          ],
          [
            "Trained two versions",
            "IndoBERT alone, and IndoBERT with the two signals added before the final layer. Both were tuned with Optuna over 30 trials.",
          ],
          [
            "Tested the difference",
            "Both were evaluated on the same 415 tweets and compared with McNemar's test.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "F1-score of 77.17% for IndoBERT alone, against 74.51% with the two signals (p = 0.0518, not significant)",
          "39.3% of the 32,719 unlabeled tweets classified as academic stress",
        ],
      },
    ],
    gallery: [
      { src: G + "academic-stress-1.jpg", alt: "The first page of the research report" },
      { src: G + "academic-stress-2.jpg", alt: "IndoBERT with the two LIWC features joined before the final layer" },
      { src: G + "academic-stress-3.jpg", alt: "Accuracy, precision, recall, and F1-score of both models" },
      { src: G + "academic-stress-4.jpg", alt: "Confusion matrices of both models on the 415 test tweets" },
    ],
    links: [
      { label: "Research report", href: THESIS },
      { label: "Write-up", href: PORTFOLIO + "academic-stress-indobert" },
    ],
  },
  {
    id: "omaha-news",
    title: "The Omaha News",
    date: "Sep 2026 to present",
    type: "Software",
    role: "Full-stack developer and designer",
    context: "Internal dashboard for the team at Omaha Investments",
    outcome: "90 to 220 articles a day, grouped into stories and ready to share",
    image: "assets/images/projects/omaha-news.jpg",
    tags: ["Python", "FastAPI", "React", "SQLite"],
    highlights: [
      "News from **19 outlets** in one dashboard",
      "Reports of the same event become **one story**",
      "**Ask AI** answers with cited sources",
    ],
    overview:
      "An internal news dashboard that helps the team at Omaha Investments keep up with the companies we cover and share important updates.",
    sections: [
      {
        heading: "The problem",
        text: "The news was collected in a spreadsheet, but the articles about our companies were hard to find in it.",
        points: [
          "90 to 220 articles every working day",
          "About 9% mention the companies we cover",
          "One event can be reported by five to ten outlets",
        ],
      },
      {
        heading: "What I did",
        steps: [
          [
            "Synced the data",
            "Articles are copied from Google Sheets into SQLite five times a day.",
          ],
          [
            "Matched the companies",
            "Each article is linked to the companies it mentions, and the ones we cover come first.",
          ],
          [
            "Grouped the reports",
            "Articles about the same event are combined into one story.",
          ],
          [
            "Prepared the digest",
            "Selected stories become short English summaries for WhatsApp.",
          ],
          [
            "Added Ask AI",
            "It searches the collected articles and answers with numbered sources.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "A daily briefing on the companies we cover",
          "Company pages with past news and sentiment",
        ],
      },
    ],
    gallery: [
      { src: G + "omaha-news-1.jpg", alt: "The sign-in page, laid out like a newspaper front page" },
      { src: G + "omaha-news-2.jpg", alt: "The morning briefing with the main companies at the top" },
      { src: G + "omaha-news-3.jpg", alt: "Ask AI, answering a question about the week with numbered sources" },
    ],
    links: [{ label: "Write-up", href: PORTFOLIO + "omaha-news" }],
  },
  {
    id: "replyline",
    title: "Replyline",
    date: "Jan 2025 to Dec 2026",
    type: "Software",
    role: "Full-stack developer",
    context: "Started during my internship at BPS Kota Kediri",
    outcome: "Replies recorded automatically, with unclear ones kept for review",
    image: "assets/images/projects/replyline.jpg",
    tags: ["Node.js", "Express", "SQLite", "React"],
    highlights: [
      "Sends **one question** to many people",
      "Records **numbered replies** automatically",
      "Keeps unclear replies for **review**",
    ],
    overview:
      "A WhatsApp app that asks a list of people one question and records their answers automatically. I started it during my internship at BPS Kota Kediri, the city's statistics office.",
    sections: [
      {
        heading: "The problem",
        text: "BPS recruits field partners from outside the office to help carry out its surveys. Each of them was messaged one by one to ask if they were available, with every answer noted by hand.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Built the first version",
            "It sent the question and read replies of 1 or 2. Any other reply was lost.",
          ],
          [
            "Expanded the answers",
            "Each survey can now have two to nine answers, and variations like \"1.\" or \"satu\" are recognized.",
          ],
          [
            "Set aside unclear replies",
            "The app doesn't guess. Replies it can't read go to a review list.",
          ],
          [
            "Corrected the totals",
            "The summary and the list now follow the same rule, checked by a test.",
          ],
          [
            "Paced the messages",
            "They go out one at a time, within set hours and a daily limit.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Answers recorded without manual entry",
          "A dashboard of who has answered and what they chose",
        ],
      },
    ],
    gallery: [
      { src: G + "replyline-1.jpg", alt: "The front page of Replyline" },
      { src: G + "replyline-2.jpg", alt: "A survey page with its answers so far" },
      { src: G + "replyline-3.jpg", alt: "Creating a survey, with a preview of the message" },
      { src: G + "replyline-4.jpg", alt: "Reviewing a reply the app couldn't read for sure" },
    ],
    links: [{ label: "Write-up", href: PORTFOLIO + "replyline" }],
  },
  {
    id: "squad-tracker",
    title: "Squad Tracker",
    date: "Nov 2026 to present",
    type: "Software",
    role: "Designer and Apps Script developer",
    context: "My own tool as a mentor in the BSI Scholarship Unggulan 2026 program",
    outcome: "Twelve mentees, each with their own progress file",
    image: "assets/images/projects/squad-tracker.jpg",
    tags: ["Google Sheets", "Apps Script"],
    highlights: [
      "One **personal file** for each mentee",
      "Updated **every 15 minutes**",
      "Checks for **mismatched records**",
    ],
    overview:
      "A Google Sheets tracker I built as a mentor in the BSI Scholarship Unggulan 2026 program, so my twelve mentees could follow their progress in one place. The screenshots use made-up names and data.",
    sections: [
      {
        heading: "The problem",
        text: "My mentees had to go through several links for their classes, mentoring sessions, and assignments, then find their own name in each one.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Connected the records",
            "Attendance and submissions come from the program's data, and each activity is marked as done, late, missed, or pending.",
          ],
          [
            "Made a file for each mentee",
            "Apps Script updates each read-only file every 15 minutes.",
          ],
          [
            "Built a mentor dashboard",
            "It gives me an overview of the squad, one month at a time.",
          ],
          [
            "Added checks",
            "Mistyped student IDs and replacement tasks filed under the wrong month are pointed out for correction.",
          ],
          [
            "Kept personal data private",
            "Student IDs and contacts don't appear in the mentees' files.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Each mentee sees what's done and what still needs attention",
          "Late and missed activities are recorded by month",
        ],
      },
    ],
    gallery: [
      {
        src: G + "squad-tracker-1.jpg",
        alt: "The monthly dashboard with each awardee's status, shown with dummy data",
      },
      { src: G + "squad-tracker-2.jpg", alt: "The squad calendar with classes, sessions, and deadlines" },
      { src: G + "squad-tracker-3.jpg", alt: "One awardee's read-only progress file" },
    ],
    links: [{ label: "Write-up", href: PORTFOLIO + "squad-tracker" }],
  },
  {
    id: "epaper-archive",
    title: "E-paper Archive",
    date: "Nov 2026 to Dec 2026",
    type: "Software",
    role: "Automation developer",
    context: "Internal tool at Omaha Investments",
    outcome: "120+ editions archived, usually in about a minute each",
    image: "assets/images/projects/epaper-archive.jpg",
    tags: ["Python", "Playwright", "FastAPI", "Google Drive API", "React"],
    highlights: [
      "One edition in **about a minute**",
      "**Original page images** instead of screenshots",
      "Every page **checked** before saving",
    ],
    overview:
      "An automation that saves a daily digital newspaper as a high-resolution PDF for the team at Omaha Investments.",
    sections: [
      {
        heading: "The problem",
        text: "Each page had to be captured with a screenshot before the team could start its analysis, and the text wasn't always readable when zoomed in.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Automated the capture",
            "Playwright opens an edition and goes through every page.",
          ],
          [
            "Checked each page",
            "A page can take more than 45 seconds to load, and two of the first 105 PDFs I checked had blank pages. The app now confirms that each page has loaded.",
          ],
          [
            "Improved the quality",
            "I replaced screenshots with the original page images, which are sharper and faster to save.",
          ],
          [
            "Simplified the system",
            "Five services became a single app.",
          ],
          [
            "Added retries",
            "A failed edition is tried again after 15 minutes, one hour, and three hours.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "120+ editions archived in Google Drive",
          "A calendar of saved and missing editions",
        ],
      },
    ],
    gallery: [
      { src: G + "epaper-archive-1.jpg", alt: "The front page of E-paper Archive" },
      { src: G + "epaper-archive-2.jpg", alt: "The month calendar with a status for each day" },
      { src: G + "epaper-archive-3.jpg", alt: "A completed month saved to Google Drive" },
    ],
    links: [{ label: "Write-up", href: PORTFOLIO + "epaper-archive" }],
  },
  {
    id: "bsi-insight",
    title: "BSI Insight",
    date: "May 2026",
    type: "Software",
    role: "ML and full-stack developer",
    context: "Personal project",
    outcome: "8,927 reviews from 146 branches in one dashboard",
    image: "assets/images/projects/bsi-insight.jpg",
    tags: ["React", "FastAPI", "PostgreSQL", "Transformers"],
    highlights: [
      "**8,927 reviews** from **146 branches**",
      "Fine-tuned **Transformer** for informal Indonesian",
      "Alerts for **one-star** reviews and spikes",
    ],
    overview:
      "BSI Insight collects Google Maps reviews from 146 BSI branches, reads the sentiment of each one, and brings everything into one dashboard, so negative trends show up early instead of weeks later.",
    sections: [
      {
        heading: "The problem",
        text: "Every branch has its own Google Maps listing, so there's a lot of customer feedback out in the open, but no easy way to read it all.",
        points: [
          "No public API for reviews",
          "Google Maps shows only about the last five months, so a missed sync loses data for good",
          'Informal Indonesian like "lelet" or "petugasnya jutek" throws off off-the-shelf models',
        ],
      },
      {
        heading: "What I did",
        steps: [
          [
            "Collected the reviews",
            "Scraped them branch by branch into PostgreSQL, with sync timing treated as a core design decision.",
          ],
          [
            "Fine-tuned the model",
            "Fine-tuned a Transformer on domain data to label sentiment and topics such as service, facilities, queues, and digital banking, and checked it against star ratings.",
          ],
          [
            "Built the dashboard",
            "Trends, the latest reviews, and alerts for a new one-star review or a sudden spike in negative ones. Each role sees only its own regions.",
          ],
        ],
      },
      {
        heading: "Results",
        points: ["8,927 reviews from 146 branches labelled and searchable in one place"],
      },
    ],
    gallery: [
      { src: G + "bsi-insight-1.jpg", alt: "Reviews with the most discussed topics" },
      { src: G + "bsi-insight-2.jpg", alt: "Sentiment trend with topics and keywords" },
      { src: G + "bsi-insight-3.jpg", alt: "Branch comparison by office type and by city or regency" },
    ],
    links: [{ label: "Write-up", href: PORTFOLIO + "bsi-insight" }],
  },
  {
    id: "flywise-predict",
    title: "FlyWise Prediction",
    date: "Jun 2025",
    type: "Software",
    role: "Data scientist",
    context: "Final project, Machine Learning course",
    outcome: "Random Forest with a test R² of 0.855",
    image: "assets/images/projects/flywise-predict.jpg",
    tags: ["Python", "scikit-learn", "Flask"],
    highlights: [
      "**824,019** records, 195,965 duplicates removed",
      "Five tree-based models compared",
      "**Random Forest**, test R² **0.855**",
    ],
    overview:
      "FlyWise estimates international flight prices before you book, using a model built from more than 800,000 flight records.",
    sections: [
      {
        heading: "The problem",
        text: "Flight prices are hard to predict, which makes trips hard to plan. I wanted to offer a concrete estimate instead of a guess.",
      },
      {
        heading: "What I did",
        steps: [
          ["Cleaned the data", "824,019 records from Kaggle, June to August 2024, with 195,965 duplicates removed."],
          ["Compared five models", "Random Forest, ExtraTrees, CatBoost, XGBoost, and LightGBM."],
          [
            "Built the app",
            "It estimates the fare for a flight, finds the five cheapest flights for a route and date, and shows how prices move in the 60 days before departure, with prices in rupiah too.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Random Forest with default settings did best, with a test R² of 0.855",
          "Tuning lowered the scores of Random Forest and ExtraTrees, so the default settings stayed",
        ],
      },
    ],
    gallery: [],
    links: [{ label: "Write-up", href: PORTFOLIO + "flywise-predict" }],
  },
  {
    id: "indonesia-province-clustering",
    title: "Indonesia Province Clustering",
    date: "Jun 2025",
    type: "Analytics",
    role: "Data analyst, then dashboard developer",
    context: "My part was the standardization and K-Means; the dashboard is my own follow-up",
    outcome: "34 provinces grouped into seven development profiles",
    image: "assets/images/projects/indonesia-province-clustering.jpg",
    tags: ["Python", "scikit-learn", "Next.js", "Leaflet"],
    highlights: [
      "BPS data, **2010 to 2023**",
      "**K-Means**, silhouette peak at seven clusters",
      "Seven profiles on a **Leaflet** map",
    ],
    overview:
      "Five of us grouped Indonesia's 34 provinces into development profiles, using 14 years of BPS data. Afterwards I built a dashboard so the results could be explored instead of read in a static report.",
    sections: [
      {
        heading: "The problem",
        text: "Welfare and development differ a lot from one province to the next, which makes one-size-fits-all policy hard to get right.",
        points: [
          "Five datasets with different province names and years, partly because provinces split along the way",
          "Indicators on different scales: poverty rate, per-capita expenditure, HDI, expected years of schooling",
        ],
      },
      {
        heading: "What I did",
        steps: [
          [
            "Merged and standardized",
            "Combined the five datasets with an inner merge, averaged 2010 to 2023 per province, and standardized the indicators.",
          ],
          [
            "Chose the number of clusters",
            "The Elbow Method pointed to three; the silhouette score peaked at 0.423 for seven, so we went with seven.",
          ],
          [
            "Built the dashboard",
            "My follow-up dashboard has an interactive map, charts for each cluster, and a national trend line. The map file was big enough to need Git LFS.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "DKI Jakarta stands alone, ahead on every indicator",
          "NTT, Papua, and Papua Barat consistently have the highest poverty rates and lowest HDI",
          "Kalimantan Utara has a lower HDI than its poverty rate would suggest",
          "The lowest-spending provinces are the most exposed when inflation rises",
        ],
      },
    ],
    gallery: [
      {
        src: G + "indonesia-province-clustering-1.jpg",
        alt: "The dashboard with national averages, a cluster filter, and the map",
      },
      {
        src: G + "indonesia-province-clustering-2.jpg",
        alt: "Each cluster's average profile next to the national trend",
      },
    ],
    links: [
      { label: "Live dashboard", href: "https://dashboard-klaster-provinsi.vercel.app/" },
      { label: "Code", href: "https://github.com/ilhamdickyd/indonesia-province-clustering" },
      {
        label: "Report",
        href: "https://portfolio-ilham.vercel.app/files/reports/Indonesia_Welfare_Clustering_Report.pdf",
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
  "Google Colab": "yellow",
  Transformers: "pink",
  IndoBERT: "pink",
  "Speech recognition": "pink",
  "Speech synthesis": "pink",
};

// Cards shown before "Load more".
// Projects per page.
export const perPage = 6;
