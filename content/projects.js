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
      "Takes **audio files** and **YouTube links**, exports to **Word**",
      "Detects the language of **each segment**, not each file",
      "**Qwen3-ASR** transcribes, **Whisper** checks the same audio",
    ],
    overview:
      "An internal tool for the research team at Omaha Investments. It transcribes public expose sessions, shareholder meetings, and interviews in Indonesian, English, Mandarin, and Korean, translates them into Indonesian, and exports the result to Word.",
    sections: [
      {
        heading: "The problem",
        text: "The team records the sessions it attends and saves them as MP3 files. Most transcription services I found were paid, and our recordings often mix languages. I wanted one system of our own for the recording, the transcript, and the translation.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Cut the audio",
            "Voice activity detection removes long silences and splits the recording at natural pauses, into pieces of up to 25 seconds.",
          ],
          [
            "Detected language per piece",
            "The first public expose I processed had an English presentation and a Korean Q&A, but came out entirely in Indonesian. Each piece now gets its own language.",
          ],
          [
            "Paired two models",
            "I tested four models on a Mandarin interview, and their scores were almost the same. Whisper caught 40% of Qwen3-ASR's mistakes, more than any other option, so it checks every line Qwen3-ASR writes.",
          ],
          [
            "Corrected and translated",
            "Claude compares both versions, fixes names and terms using a glossary, and translates the text into Indonesian.",
          ],
          [
            "Built the app",
            "A FastAPI backend and a React interface handle uploads, YouTube links, audio playback beside the transcript, and Word export.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Up to 45% fewer errors than a single model, in internal testing",
          "One place for the audio, the transcript, and the translation",
          "Speech recognition runs on our own computer, without a paid transcription service",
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
      "Studied the **math behind diffusion models**, from DDPM to DiffWave",
      "Fine-tuned on **4.94 hours** of speech",
      "PESQ **+36.4%**, MCD **−28.2%** over the pretrained model",
    ],
    overview:
      "My research project at KAIST's Department of Mathematical Sciences, where the focus was the mathematics behind AI. I studied how diffusion models work, then fine-tuned DiffWave, a vocoder that turns a spectrogram into speech, and compared it with BigVGAN.",
    sections: [
      {
        heading: "The problem",
        text: "The goal was to learn the math, see how it's implemented in a model, and understand it well enough to modify the model later. For the experiment, I wanted to see how well DiffWave could work with limited data. LJSpeech, a dataset often used to train it, has around 24 hours of speech, and I had 4.94.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Studied the math",
            "I started with DDPM (Ho et al., 2020), following the forward process, the reverse process, and how the training objective reduces to predicting the added noise.",
          ],
          [
            "Connected it to audio",
            "DiffWave keeps the same objective, but replaces the U-Net with dilated convolutions and uses a mel-spectrogram as a guide.",
          ],
          [
            "Prepared the data",
            "2,009 files from an Indonesian-Korean speech translation pipeline, split into 1,607 for training, 200 for validation, and 202 for testing.",
          ],
          [
            "Fine-tuned the model",
            "I continued from an LJSpeech checkpoint for about 5,000 steps on a free Colab GPU, saving every 100 steps because the session often disconnected.",
          ],
          [
            "Compared the output",
            "Both the pretrained and fine-tuned models generated the 202 test sentences, scored against BigVGAN's output.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "MCD fell from 5.820 to 4.180 dB, PESQ rose from 1.701 to 2.320, and STOI from 0.872 to 0.925",
          "The model pretrained on English didn't transfer well to this data until it was fine-tuned",
          "BigVGAN's output was the reference, and there was no listening test, so the scores show similarity to BigVGAN",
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
      "**50,400** tweets scraped, **36,355** left after cleaning",
      "**2,071** labeled by three annotators, Fleiss' Kappa **0.8268**",
      "F1-score of **77.17%** with IndoBERT",
    ],
    overview:
      "My undergraduate thesis. A model that predicts whether a tweet from an Indonesian university student expresses academic stress. I handled the full process, from scraping and cleaning the data to training and testing the model.",
    sections: [
      {
        heading: "The problem",
        text: "I'm interested in social topics like education and health, and wanted to bring that into data science. Students often write about academic pressure on X, but research on Indonesian students was still limited. Psychology studies also link distress to using \"I\" and negative words more often, so I tested whether those two signals would help the model.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Collected the tweets",
            "50,400 tweets from August 2024 to July 2025, using five keywords: kuliah, matkul, dosen, IPK, and UKT.",
          ],
          [
            "Cleaned the data",
            "Rules removed retweets, duplicates, ads, and unrelated posts, and I checked the unclear ones by hand. Slang was turned into standard words, while stopwords stayed because IndoBERT reads the whole sentence.",
          ],
          [
            "Labeled a sample",
            "Three annotators followed written guidelines, giving 893 stress and 1,178 non-stress tweets.",
          ],
          [
            "Trained two versions",
            "IndoBERT alone, and IndoBERT with the share of \"I\" words and negative words added before the final layer. Both were tuned with Optuna over 30 trials.",
          ],
          [
            "Tested the difference",
            "Both versions were compared on the same 415 tweets with McNemar's test, and the better one was run on 32,719 unlabeled tweets.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "IndoBERT alone reached an F1-score of 77.17%, compared with 74.51% with the two signals, a difference that wasn't statistically significant (p = 0.0518)",
          "The signals only count words, so a joke with negative words could look like stress",
          "The model classified 39.3% of the unlabeled tweets as academic stress",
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
      "Groups articles on the same event into **one story**",
      "Prepares **English summaries** with links for WhatsApp",
    ],
    overview:
      "An internal dashboard for the team at Omaha Investments. It brings together news on Indonesian listed companies, puts the companies we cover first, and prepares short English summaries for our WhatsApp groups.",
    sections: [
      {
        heading: "The problem",
        text: "News on the companies we cover is spread across many outlets, so it's easy to miss an update. The articles were already collected in a Google Sheet, but a long spreadsheet is hard to read each morning.",
        points: [
          "Between 90 and 220 articles every working day",
          "Only about 9% mention the companies we cover",
          "One event is often written up by five to ten outlets",
        ],
      },
      {
        heading: "What I did",
        steps: [
          [
            "Synced the data",
            "The app copies new articles from the sheet into SQLite five times a day.",
          ],
          [
            "Sorted by company",
            "Each article is matched to the companies it mentions, and the ones we cover appear first.",
          ],
          [
            "Grouped the articles",
            "Articles about the same event become one story, with every source still available.",
          ],
          [
            "Prepared the messages",
            "Each story can become a WhatsApp message with a headline, a short English summary, and a link. The app records who sent it, so the same story doesn't go out twice.",
          ],
          [
            "Added Ask AI",
            "Questions are answered from the articles in the database, with numbered sources.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "A daily briefing that opens with news on the companies we cover",
          "A page for each company, with its news and sentiment",
          "A WhatsApp Digest for choosing stories and preparing the messages",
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
    outcome: "Replies recorded automatically, with unclear ones kept for a person to check",
    image: "assets/images/projects/replyline.jpg",
    tags: ["Node.js", "Express", "SQLite", "React"],
    highlights: [
      "Asks many people **one question** on WhatsApp",
      "Reads **numbered replies** and saves them by name",
      "Keeps unclear replies for a **person to check**",
    ],
    overview:
      "A WhatsApp app that sends a question to a list of people, reads their numbered replies, and shows the answers on a dashboard. I started it during my internship at BPS Kota Kediri, the city's statistics office.",
    sections: [
      {
        heading: "The problem",
        text: "BPS works with field partners, people from outside the office who are recruited to help with surveys. During my internship, I saw how someone asked dozens of them one by one on WhatsApp whether they were available, then kept the answers in a spreadsheet. I wanted to automate that step.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Built the first version",
            "It sent the invitation and read replies of 1 or 2. Any other reply was lost, and the summary didn't always match the list behind it.",
          ],
          [
            "Made the question flexible",
            "Each survey has its own message and two to nine answer choices.",
          ],
          [
            "Read the replies",
            "Forms like \"1\", \"1.\", and \"satu\" count as the same answer. A reply the app can't read clearly goes into a list for someone to check.",
          ],
          [
            "Fixed the counting",
            "The summary and the list now use the same rule, and a test compares them.",
          ],
          [
            "Controlled the sending",
            "Messages go out one at a time, a few seconds apart, within set hours and a daily limit. People can reply \"stop\" to opt out.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Each answer is saved under the person's name without manual entry",
          "The dashboard shows who has answered, who hasn't, and which replies need checking",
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
      "Brings **classes, mentoring, tasks, and quizzes** together",
      "Each mentee sees **their own progress**",
      "Refreshed **every 15 minutes** from the program's data",
    ],
    overview:
      "A Google Sheets tracker I built on my own initiative as a mentor in the BSI Scholarship Unggulan 2026 program. It gives each of my twelve mentees one file to follow their own classes, tasks, and monthly progress. The screenshots use made-up names and data.",
    sections: [
      {
        heading: "The problem",
        text: "Information in the program goes from the admins to the mentors, then to the mentees. Schedules, attendance, and submissions were spread across different links, and mentees had to open each one and look for their own name.",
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
            "Apps Script refreshes twelve read-only files every 15 minutes. Each one shows the mentee's own progress and the squad's schedule.",
          ],
          [
            "Built the mentor's view",
            "A dashboard shows the whole squad, one month at a time.",
          ],
          [
            "Added data checks",
            "The tracker shows which records need a look, such as a mistyped student ID, and matches a replacement task to the missed session by date.",
          ],
          [
            "Protected personal data",
            "Student IDs and contacts stay in my file and don't appear in the mentees' files.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Mentees can see what they've finished, what's missing, and what to do next",
          "A monthly record of late and missed activities they can use to review their own progress",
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
      "A full edition in **about a minute**",
      "Downloads the **original page images**, clear when zoomed in",
      "Checks for **missing and blank pages** before saving",
    ],
    overview:
      "An internal tool at Omaha Investments that saves each digital edition of a daily newspaper as one PDF in Google Drive, filed by date, with a calendar that shows which days have been saved.",
    sections: [
      {
        heading: "The problem",
        text: "Before the team could analyze the day's newspaper, someone had to take a screenshot of every page, one by one. It took time, and the text wasn't always sharp when zoomed in.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Automated the pages",
            "Playwright opens the edition from its link and goes through every page, then the pages are combined into one PDF and uploaded to Google Drive.",
          ],
          [
            "Checked every page",
            "The site can take more than 45 seconds to load a page, and two of the first 105 PDFs I checked had blank ones. The app now waits for each page to load and rejects blank pages.",
          ],
          [
            "Improved the quality",
            "The first version took screenshots. The app now downloads the page images from the site and only takes screenshots if that fails.",
          ],
          [
            "Simplified the system",
            "The first version needed five services. I rebuilt it as a single app.",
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
          "120+ editions archived, usually in about a minute each",
          "Pages that stay clear when zoomed in",
          "A calendar that shows which days are saved and which are missing",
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
