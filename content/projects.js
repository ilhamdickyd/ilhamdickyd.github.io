// Projects, in display order. The same facts as the portfolio write-ups, shorter and more technical.
// highlights: card bullets, **text** renders bold.
// sections: shown in the project window in this order. Each has text, points, or both.
// gallery: images shown at the end of the project window.

const G = "assets/images/projects/gallery/";
const PORTFOLIO = "https://portfolio-ilham.vercel.app/projects/";
const REPORT =
  "https://portfolio-ilham.vercel.app/files/Projects/Comparative_Evaluation_of_DiffWave_and_BigVGAN_Vocoders_for_Fine-tuned_Text-to-Speech_Synthesis_with_Limited_Training_Data.pdf";

export const projects = [
  {
    id: "transcriber",
    title: "Transcriber",
    date: "Nov 2026 to present",
    context: "Internal tool for the research team at Omaha Investments",
    role: "Designed and built it",
    outcome: "Up to 45% fewer transcription errors than a single model, in internal testing",
    image: "assets/images/projects/transcriber.jpg",
    tags: ["Python", "Speech recognition", "FastAPI", "React", "SQLite"],
    highlights: [
      "Splits recordings at **natural pauses**",
      "**Qwen3-ASR** transcribes, **Whisper** flags disagreements",
      "Errors down **14%** in Mandarin and up to **45%** in Indonesian",
    ],
    overview:
      "Transcripts of shareholder meetings, public expose sessions, and interviews in Indonesian, English, Mandarin, and Korean, with an Indonesian translation beside each line and the lines worth listening to again marked.",
    sections: [
      {
        heading: "Background",
        text: 'The team used a terminal script with a single model. For Mandarin there was no way to tell whether a line was right: 安全边际 ("margin of safety") once came out as 安全编辑 ("safe editing") and nothing flagged it. YouTube audio went through a converter site and was deleted afterwards, so nothing was left to listen back to.',
      },
      {
        heading: "How It Works",
        points: [
          "A file or YouTube link goes in; the recording is cut at natural pauses and Qwen3-ASR writes the transcript",
          "Whisper transcribes the same passages separately, and every line where the two disagree is marked",
          "Claude fixes misheard names and terms using a glossary and Whisper's version; every correction can be undone",
          "Language is detected per segment, and the speech models run locally so recordings stay on the machine",
        ],
      },
      {
        heading: "Challenges",
        text: "Four models tested on a Mandarin interview with human subtitles scored almost the same, 12.7% to 13.1% error. Accuracy alone couldn't decide, so I measured which second model writes something different when the first is wrong: Whisper caught 40% of Qwen3-ASR's mistakes, another Mandarin model only 11 to 13%. A public expose with an English presentation and a Korean Q&A first came out entirely as Indonesian; with per-segment language detection, disagreement on those parts dropped from 87% to 5%.",
      },
      {
        heading: "Results",
        text: "Two models plus Claude's corrections reduced errors by 14% in Mandarin and by up to 45% in Indonesian, compared with a single model, in internal testing.",
      },
      {
        heading: "What I Learned",
        text: "Measure first, then decide. Full-precision models and longer audio chunks made no measurable difference, so the faster settings stayed.",
      },
    ],
    gallery: [
      {
        src: G + "transcriber-1.jpg",
        alt: "A transcript page with the waveform, where blue marks show the lines to listen to",
      },
      {
        src: G + "transcriber-2.jpg",
        alt: "Marked lines with Whisper's version and Claude's corrections next to the translation",
      },
      { src: G + "transcriber-3.jpg", alt: "The front page of Transcriber" },
    ],
    links: [{ label: "Write-up and demo video", href: PORTFOLIO + "transcriber" }],
  },
  {
    id: "diffwave-bigvgan",
    title: "DiffWave vs. BigVGAN Vocoder",
    date: "Aug 2026",
    context: "KAI-X Research Internship, STATHT Lab, KAIST",
    role: "Research intern",
    outcome: "PESQ up 36.4% and MCD down 28.2% over the pretrained model",
    image: "assets/images/projects/diffwave-bigvgan.jpg",
    tags: ["Python", "PyTorch", "Speech synthesis", "Google Colab"],
    highlights: [
      "Fine-tuned from an **LJSpeech** checkpoint",
      "**4.94 hours** of Indonesian-Korean speech",
      "PESQ **+36.4%**, MCD **−28.2%**",
    ],
    overview:
      "Fine-tuning a pretrained DiffWave vocoder on 4.94 hours of Indonesian-Korean speech, to test it as a low-resource alternative to BigVGAN, the vocoder the existing text-to-speech pipeline used.",
    sections: [
      {
        heading: "Background",
        text: "DiffWave is usually trained on large datasets such as LJSpeech, around 24 hours, with plenty of compute. I wanted to see how far a small dataset and one free Colab GPU could go.",
        points: [
          "2,009 audio files: 1,607 training, 200 validation, 202 test",
          "Started from an LJSpeech checkpoint and fine-tuned for about 5,000 more steps",
        ],
      },
      {
        heading: "How It Works",
        points: [
          "Mel-spectrograms computed for every file; the checkpoint fine-tuned on the training set",
          "Audio generated for all 202 test utterances with the pretrained and fine-tuned models, using 6-step fast sampling instead of 200",
          "Outputs compared with BigVGAN's using MCD, PESQ, and STOI",
        ],
      },
      {
        heading: "Challenges",
        text: "The free Colab GPU kept disconnecting, so a checkpoint was saved every epoch (100 steps). There was no time for a listening test or a hyperparameter search, so the reference defaults stayed and the evaluation relied on objective metrics.",
      },
      {
        heading: "Results",
        points: [
          "MCD 5.820 → 4.180 dB (−28.2% over the pretrained model)",
          "PESQ 1.701 → 2.320 (+36.4%), STOI 0.872 → 0.925",
          "A vocoder trained on English doesn't carry over to another language on its own, but a little fine-tuning closes much of the gap",
        ],
      },
      {
        heading: "What I Learned",
        text: "Most of the time went into the math, following how the input moves through each equation. That made the architecture, and where it could be changed, much clearer.",
      },
    ],
    gallery: [
      { src: G + "diffwave-1.jpg", alt: "The first page of the research report" },
      { src: G + "diffwave-2.jpg", alt: "MCD, PESQ, and STOI for the pretrained and fine-tuned models" },
    ],
    links: [
      { label: "Research report", href: REPORT },
      { label: "Write-up", href: PORTFOLIO + "diffwave-bigvgan-vocoder" },
    ],
  },
  {
    id: "omaha-news",
    title: "The Omaha News",
    date: "Sep 2026 to present",
    context: "Internal dashboard for the team at Omaha Investments",
    role: "Designed and built it",
    outcome: "90 to 220 articles a day, grouped into stories and ready to share",
    image: "assets/images/projects/omaha-news.jpg",
    tags: ["Python", "FastAPI", "React", "SQLite"],
    highlights: [
      "Syncs articles **five times a day**",
      "Groups articles on one event into a **story**",
      "**Ask AI** answers only from its own database, with sources",
    ],
    overview:
      "News on Indonesian listed companies in one place: a morning briefing on the companies the team covers, articles grouped into stories, and WhatsApp-ready digests.",
    sections: [
      {
        heading: "Background",
        text: "Articles were already collected into a Google Sheet, 90 to 220 every working day. A spreadsheet stores news well but is hard to read first thing in the morning, and the daily question is simple: what happened to our companies, and what should I read first?",
      },
      {
        heading: "How It Works",
        points: [
          "Copies the sheet into its own database five times a day and never writes back",
          "The morning briefing starts with the covered companies; the news page groups articles into stories",
          "The WhatsApp Digest turns each story into a message ready to send",
          "Reachable only through a private network, with a daily database backup",
        ],
      },
      {
        heading: "Challenges",
        text: "Only about 9% of articles mention the covered companies, and some get a handful of stories a month, so every page had to stay useful on quiet days instead of filling with empty boxes. One event is often written up by five to ten outlets, so related articles are grouped into one story.",
      },
      {
        heading: "Key Features",
        text: "Ask AI answers only from articles in the database, searches all of them when needed, and backs each answer with numbered sources. Anything cited from outside that data is dropped.",
      },
      {
        heading: "What I Learned",
        text: "Most of the work was deciding what to leave out. After several dropped directions, the layout follows how the team reads: like a newspaper, with our companies on the front page and the rest of the market inside.",
      },
    ],
    gallery: [
      { src: G + "omaha-news-1.jpg", alt: "The sign-in page, laid out like a newspaper front page" },
      { src: G + "omaha-news-2.jpg", alt: "The morning briefing with the main companies at the top" },
      { src: G + "omaha-news-3.jpg", alt: "Ask AI answering with numbered sources from the database" },
    ],
    links: [{ label: "Write-up and demo video", href: PORTFOLIO + "omaha-news" }],
  },
  {
    id: "replyline",
    title: "Replyline",
    date: "Jan 2025 to Dec 2026",
    context: "Started during my internship at BPS Kota Kediri, rebuilt later",
    role: "Designed and built it",
    outcome: "Replies counted automatically, unclear ones held for a person to review",
    image: "assets/images/projects/replyline.jpg",
    tags: ["Node.js", "Express", "SQLite", "React"],
    highlights: [
      'Counts "1", "1." or "satu" as **one answer**',
      "Unclear replies wait for **review**",
      "Paced sending with a **daily cap** and opt-out",
    ],
    overview:
      "Sends one question to a list of people on WhatsApp, records each numbered reply against their name, and shows who has answered, who hasn't, and who might need another message.",
    sections: [
      {
        heading: "Background",
        text: "At BPS Kota Kediri, survey helpers were invited one WhatsApp message at a time and tracked in a spreadsheet of yes, no, and no reply. The first version was a small bot that sent the invitation and read replies of 1 or 2.",
      },
      {
        heading: "How It Works",
        points: [
          "Built around surveys: each has its own message and two to nine answers, each with its own thank-you",
          'A reply that clearly points to one answer is counted, whether "1", "1.", or "satu"; anything unclear waits under Needs a look',
          "Messages go out one at a time, a few seconds apart, within sending hours and a daily limit",
          'Anyone who replies "stop" is never messaged again',
        ],
      },
      {
        heading: "Challenges",
        text: "The first version's summary could say three people hadn't answered while the list showed none. Questions were fixed at yes or no, so other replies were lost, and there were no tests or backups.",
      },
      {
        heading: "What I Learned",
        text: "A number on the screen has to match the list behind it. Every count now comes from one definition, and a test checks each number against its list. When a reply is unclear, asking a person beats guessing.",
      },
    ],
    gallery: [
      { src: G + "replyline-1.jpg", alt: "A survey page while invitations are being sent" },
      { src: G + "replyline-2.jpg", alt: "Creating a survey, with a preview of the message" },
      { src: G + "replyline-3.jpg", alt: "Reviewing a reply the app couldn't read for sure" },
    ],
    links: [{ label: "Write-up and demo video", href: PORTFOLIO + "replyline" }],
  },
  {
    id: "squad-tracker",
    title: "Squad Tracker",
    date: "Nov 2026 to present",
    context: "My own tool as a mentor in the BSI Scholarship Unggulan 2026 program",
    role: "Designed and built it from scratch",
    outcome: "Twelve awardees in one file, each with their own read-only progress file",
    image: "assets/images/projects/squad-tracker.jpg",
    tags: ["Google Sheets", "Apps Script"],
    highlights: [
      "Tracks classes, mentoring, tasks, and quizzes **by month**",
      "**Lateness** from each session's start time",
      "A file per awardee, **refreshed every 15 minutes**",
    ],
    overview:
      "One Google Sheets file for twelve awardees' monthly classes, mentoring sessions, reflections, tasks, and quizzes, plus a read-only progress file for each awardee, updated every 15 minutes.",
    sections: [
      {
        heading: "Background",
        text: "Each month has a development class, a mentoring session, an async reflection, a task, and a quiz, each with its own date and deadline, recorded in different places. The question each month: who is on track, and who needs a reminder?",
      },
      {
        heading: "How It Works",
        points: [
          "The dashboard shows every awardee and activity for one month: done, late, missed, or pending",
          "The calendar is built from the schedule; attendance records arrival time and works out lateness",
          "Each awardee's read-only file shows their own progress and the squad's schedule, with squadmates listed without IDs or contacts",
        ],
      },
      {
        heading: "Challenges",
        text: "Several data sources mean small mistakes pile up quietly. The tracker checks its own sources and names what needs a look; a replacement task is matched to the missed session by date, not by the month picked in the form. A date without a time turns red, and an awardee who withdraws stays on the roster, struck through.",
      },
      {
        heading: "Key Features",
        points: [
          "A date and time picker in its own menu, so every date is entered the same way",
          "The awardee file works on a phone, with each tab on its own page",
        ],
      },
      {
        heading: "What I Learned",
        text: "Privacy had to be designed in from the start: my file holds IDs and contacts, the awardee files don't. The demo uses made-up names and data.",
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
    links: [{ label: "Write-up and demo video", href: PORTFOLIO + "squad-tracker" }],
  },
  {
    id: "epaper-archive",
    title: "E-paper Archive",
    date: "Nov 2026 to Dec 2026",
    context: "Internal tool at Omaha Investments",
    role: "Designed and built it",
    outcome: "117 editions archived, with blank pages caught before upload",
    image: "assets/images/projects/epaper-archive.jpg",
    tags: ["Python", "Playwright", "FastAPI", "Google Drive API", "React"],
    highlights: [
      "Saves a page only when **three checks** agree",
      "Retries after **15 min, 1 h, and 3 h**",
      "**117 editions** archived",
    ],
    overview:
      "Saves each edition of a daily newspaper's page-flip e-paper as one PDF in Google Drive, filed by date, with a calendar of saved and missing days.",
    sections: [
      {
        heading: "Background",
        text: "The viewer has no download button, so keeping an archive meant saving pages by hand. The only question each morning: is any day missing?",
      },
      {
        heading: "How It Works",
        text: "The first version archived 117 editions dated June to December 2026, but had grown into five services for one daily task. I rebuilt it as a single process, with the month's calendar as the main screen.",
      },
      {
        heading: "Challenges",
        text: "The viewer can take over 45 seconds to draw a page; the first scraper waited three and a half. A check of 105 archived PDFs found two editions with blank pages.",
        points: [
          "A page is saved only when the page counter, the loaded image, and a pixel check agree",
          "An edition that stays blank fails instead of being uploaded",
          "Failed editions retry after 15 minutes, an hour, and three hours",
        ],
      },
      {
        heading: "What I Learned",
        text: "A second check that re-downloaded every PDF only cost time once the first check was reliable, so it went. One idea stayed: measuring how much of a page is identical tells a page caught mid-turn from two dense pages of legal notices.",
      },
    ],
    gallery: [
      { src: G + "epaper-archive-1.jpg", alt: "The front page of E-paper Archive" },
      { src: G + "epaper-archive-2.jpg", alt: "The month calendar with a status for each day" },
      { src: G + "epaper-archive-3.jpg", alt: "A completed month saved to Google Drive" },
    ],
    links: [{ label: "Write-up and demo video", href: PORTFOLIO + "epaper-archive" }],
  },
  {
    id: "bsi-insight",
    title: "BSI Insight",
    date: "May 2026",
    context: "Personal project",
    role: "Built it on my own",
    outcome: "8,927 reviews from 146 branches in one dashboard",
    image: "assets/images/projects/bsi-insight.jpg",
    tags: ["React", "FastAPI", "PostgreSQL", "Transformers"],
    highlights: [
      "**8,927 reviews** from **146 branches**",
      "Fine-tuned **Transformer** for informal Indonesian",
      "Alerts for **one-star** reviews and spikes",
    ],
    overview:
      "Collects Google Maps reviews from 146 BSI branches, labels sentiment and topics, and shows everything in one dashboard so negative trends surface early.",
    sections: [
      {
        heading: "Background",
        text: "Every branch has its own Google Maps listing, so feedback is public but scattered.",
        points: [
          "8,927 reviews across 146 branches",
          "Each labelled positive, negative, or neutral, and tagged with topics like service, facilities, queues, and digital banking",
        ],
      },
      {
        heading: "How It Works",
        points: [
          "Reviews scraped branch by branch into PostgreSQL",
          "A fine-tuned Transformer labels sentiment and keywords",
          "The dashboard shows trends, the latest reviews, and alerts; each role sees only its regions",
        ],
      },
      {
        heading: "Challenges",
        text: 'There is no public API for reviews, and Google Maps shows roughly the last five months, so a missed sync loses data for good; sync timing became a core design decision. Informal Indonesian like "lelet" or "petugasnya jutek" threw off off-the-shelf models, so the model was fine-tuned on domain data and checked against star ratings.',
      },
      {
        heading: "What I Learned",
        text: "Most of the complexity lives between the layers. A working scraper can still fail on timing, and a model that looks accurate still needs calibrating on real data.",
      },
    ],
    gallery: [
      { src: G + "bsi-insight-3.jpg", alt: "The main dashboard with ratings, sentiment, and alerts" },
      { src: G + "bsi-insight-4.jpg", alt: "Reviews with the most discussed topics" },
      { src: G + "bsi-insight-5.jpg", alt: "Sentiment trend with topics and keywords" },
    ],
    links: [{ label: "Write-up", href: PORTFOLIO + "bsi-insight" }],
  },
  {
    id: "flywise-predict",
    title: "FlyWise Prediction",
    date: "Jun 2025",
    context: "Final project, Machine Learning course",
    outcome: "Random Forest with a test R² of 0.855, trained on 800,000+ records",
    image: "assets/images/projects/flywise-predict.jpg",
    tags: ["Python", "scikit-learn", "Flask"],
    highlights: [
      "**824,019** records, 195,965 duplicates removed",
      "Five tree-based models compared",
      "**Random Forest**, test R² **0.855**",
    ],
    overview:
      "Estimates international flight prices before booking, from a model trained on more than 800,000 flight records.",
    sections: [
      {
        heading: "Background",
        points: [
          "824,019 records from Kaggle, June to August 2024, with 195,965 duplicates removed",
          "Random Forest, ExtraTrees, CatBoost, XGBoost, and LightGBM compared",
        ],
      },
      {
        heading: "How It Works",
        points: [
          "Estimates the fare for one flight, with prices in rupiah too",
          "Finds the five cheapest flights for a route and date",
          "Shows how prices move in the 60 days before departure",
        ],
      },
      {
        heading: "Results",
        text: "Random Forest with default settings did best, with a test R² of 0.855.",
      },
      {
        heading: "What I Learned",
        text: "Tuning made things worse: Random Forest and ExtraTrees both scored lower after tuning, so the defaults stayed. Measure before assuming more effort means a better model.",
      },
    ],
    gallery: [],
    links: [{ label: "Write-up", href: PORTFOLIO + "flywise-predict" }],
  },
  {
    id: "hybrid-summarization",
    title: "Hybrid Summarization",
    date: "Jun 2025",
    context: "Research project",
    outcome: "ROUGE-1 of 0.448, the best of every variant tested",
    image: "assets/images/projects/hybrid-summarization.jpg",
    tags: ["Python", "BART", "TextRank", "PyTorch"],
    highlights: [
      "**TextRank** picks key sentences for **BART-Large**",
      "109 NLP articles from ScienceDirect",
      "ROUGE-1 **0.448** with TextRank",
    ],
    overview:
      "Writing abstracts for scientific papers, testing whether BART-Large and TextRank work better together than either alone.",
    sections: [
      {
        heading: "Background",
        points: [
          "109 NLP research articles scraped from ScienceDirect",
          "Five models compared before fine-tuning; BART-Large was strongest at ROUGE-1 0.343",
        ],
      },
      {
        heading: "How It Works",
        points: [
          "TextRank picks the key sentences as a guide",
          "A fine-tuned BART-Large writes an abstract, combined with the TextRank output and passed through BART again",
          "Each result is scored with ROUGE against the paper's real abstract",
        ],
      },
      {
        heading: "Results",
        points: [
          "Fine-tuning alone raised ROUGE-1 from 0.343 to 0.433",
          "Adding TextRank reached 0.448, with ROUGE-2 0.114 and ROUGE-L 0.211",
          "Adding HierGNN instead scored lower on every metric",
        ],
      },
      {
        heading: "What I Learned",
        text: "The more complex option isn't always better: HierGNN added a hierarchy this dataset didn't need, while the simpler TextRank guide helped. Limited compute meant small batches and a modest dataset.",
      },
    ],
    gallery: [],
    links: [{ label: "Write-up", href: PORTFOLIO + "hybrid-summarization" }],
  },
  {
    id: "fake-news-detection",
    title: "Fake News Detection",
    date: "Jan 2025",
    context: "Final project, Data Mining course",
    outcome: "95.7% balanced accuracy with CatBoost",
    image: "assets/images/projects/fake-news-detection.jpg",
    tags: ["Python", "Word2Vec", "CatBoost", "scikit-learn"],
    highlights: [
      "**Word2Vec** embeddings with **SMOTE**",
      "954 real and 310 fake articles",
      "**CatBoost**, 95.7% balanced accuracy",
    ],
    overview: "From scraping news articles to a classifier that tells real news from fake.",
    sections: [
      {
        heading: "Background",
        points: [
          "954 real articles from seven credible sources such as AP News, BBC, and Reuters, and 310 from seven known fake news sites",
          "About three real to one fake, so SMOTE balanced the training set",
        ],
      },
      {
        heading: "How It Works",
        points: [
          "Articles cleaned, tokenized, and lemmatized",
          "Word2Vec turns each into a vector",
          "Linear SVM, Random Forest, and CatBoost judged by balanced accuracy and the confusion matrix",
        ],
      },
      {
        heading: "Challenges",
        text: "Satire was sometimes read as real, non-English headlines confused the model, and sensational but legitimate stories were flagged as fake. These are hard cases for human readers too.",
      },
      {
        heading: "Results",
        points: [
          "CatBoost 95.7% balanced accuracy, against 91.9% for Random Forest and 87.6% for SVM",
          "36 of 39 fake articles caught, one real article wrongly flagged",
        ],
      },
    ],
    gallery: [],
    links: [
      { label: "Write-up", href: PORTFOLIO + "fake-news-detection" },
      {
        label: "Project files",
        href: "https://drive.google.com/drive/folders/1UD_Z3TxqJtZx66RsWQ7-rzTgz0Yy9VBM?usp=sharing",
      },
    ],
  },
  {
    id: "indonesia-province-clustering",
    title: "Indonesia Province Clustering",
    date: "Jun 2025",
    context: "Course group project, team of five",
    role: "Standardization and K-Means; the dashboard is my own follow-up",
    outcome: "34 provinces grouped into seven development profiles",
    image: "assets/images/projects/indonesia-province-clustering.jpg",
    tags: ["Python", "scikit-learn", "Next.js", "Leaflet"],
    highlights: [
      "BPS data, **2010 to 2023**",
      "**K-Means**, silhouette peak at seven clusters",
      "Seven profiles on a **Leaflet** map",
    ],
    overview:
      "Grouping Indonesia's 34 provinces into development profiles from 14 years of BPS data, then exploring the result on an interactive map.",
    sections: [
      {
        heading: "Background",
        text: "Welfare differs a lot between provinces, so one-size-fits-all policy is hard to get right. Indicators included the poverty rate, per-capita expenditure, HDI, and expected years of schooling.",
        points: [
          "BPS data 2010 to 2023, merged from five datasets and averaged per province",
          "The Elbow Method pointed to three clusters; the silhouette score peaked at 0.423 for seven, so seven it was",
        ],
      },
      {
        heading: "How It Works",
        text: "I cleaned and standardized the data and ran K-Means. The dashboard has an interactive map, charts per cluster, and a national trend line.",
      },
      {
        heading: "Challenges",
        text: "The five datasets used different province names and years, partly because provinces split along the way; an inner merge handled the mismatches. The map file needed Git LFS.",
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
      {
        heading: "What I Learned",
        text: "The most came after the analysis: connecting five messy datasets to one province map and getting it live.",
      },
    ],
    gallery: [
      { src: G + "clustering-2.jpg", alt: "The dashboard with national averages, a cluster filter, and the map" },
      { src: G + "clustering-3.jpg", alt: "Each cluster's average profile next to the national trend" },
    ],
    links: [
      { label: "Live dashboard", href: "https://dashboard-klaster-provinsi.vercel.app/" },
      { label: "Code", href: "https://github.com/ilhamdickyd/indonesia-province-clustering" },
      {
        label: "Report",
        href: "https://portfolio-ilham.vercel.app/files/Projects/2026_Welfare_Clustering_Indonesia.pdf",
      },
    ],
  },
  {
    id: "ksei-dashboard",
    title: "KSEI Investor Dashboard",
    date: "Jan 2025",
    context: "Built during my internship at BPS Kota Kediri",
    role: "Extracted the data and built the dashboard",
    outcome: "Four years of PDF reports turned into a dashboard you can explore",
    image: "assets/images/projects/ksei-dashboard.jpg",
    tags: ["Next.js", "TypeScript", "React"],
    highlights: [
      "Figures extracted from **PDF reports**",
      "Monthly trends, growth, and volatility",
      "**4.3 million** new investors in 2024",
    ],
    overview:
      "Four years of KSEI data on new investors, across the capital market, mutual funds, C-BEST, and government bonds, as a dashboard instead of PDFs.",
    sections: [
      {
        heading: "Background",
        text: "KSEI data on new investors came up often in regional financial discussions at BPS Kota Kediri, but only as PDF reports.",
      },
      {
        heading: "How It Works",
        text: "The numbers were pulled out of the PDFs and checked by hand. Three views:",
        points: [
          "An overview with monthly trends",
          "Growth and volatility analysis",
          "A side-by-side comparison of categories",
        ],
      },
      {
        heading: "Challenges",
        text: "There was no structured export, so every number was checked against the PDFs before use.",
      },
      {
        heading: "Results",
        points: [
          "4.3 million new investors in 2024, with average monthly growth of 6%",
          "Capital market and mutual funds each above 1.7 million new investors",
          "Government bonds grew fastest at 58.61% despite the smallest base",
          "C-BEST was the most volatile at 41.34%",
        ],
      },
    ],
    gallery: [
      { src: G + "ksei-2.jpg", alt: "Assets by region with a monthly trend line" },
      { src: G + "ksei-4.jpg", alt: "Growth of each investor category from 2021 to 2024" },
    ],
    links: [
      { label: "Live dashboard", href: "https://ksei-dashboard.vercel.app/" },
      { label: "Code", href: "https://github.com/ilhamdickyd/ksei-dashboard" },
      {
        label: "Article",
        href: "https://medium.com/@ilham.dicky.darmawan/visualisasi-tren-dan-kinerja-investor-pasar-modal-indonesia-studi-kasus-data-ksei-2021-2024-8eef8eb32d6d",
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
  "Google Colab": "yellow",
  Transformers: "pink",
  BART: "pink",
  "Speech recognition": "pink",
  "Speech synthesis": "pink",
  TextRank: "brown",
  Word2Vec: "brown",
};

// Cards shown before "Load more".
export const initialCount = 6;
