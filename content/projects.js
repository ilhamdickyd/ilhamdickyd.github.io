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
      "Splits recordings at **natural pauses**",
      "**Qwen3-ASR** transcribes, **Whisper** flags disagreements",
      "Errors down **14%** in Mandarin and up to **45%** in Indonesian",
    ],
    overview:
      "Our research team listens to shareholder meetings, public expose sessions, and interviews in Indonesian, English, Mandarin, and Korean. Transcriber turns each recording into a transcript with an Indonesian translation beside it, and marks the lines worth listening to again.",
    sections: [
      {
        heading: "The problem",
        text: 'We relied on a terminal script running a single model. For Mandarin I had no way of telling whether a line was right: 安全边际 ("margin of safety") once came out as 安全编辑 ("safe editing"), and nothing flagged it.',
        points: [
          "One model, so a confident mistake looked the same as a correct line",
          "YouTube audio went through a converter site and was deleted afterwards, so there was nothing to listen back to",
          "Recordings often switch language halfway through",
        ],
      },
      {
        heading: "What I did",
        steps: [
          [
            "Compared four models",
            "Ran four models on a Mandarin interview with human subtitles. Their error rates were almost the same, 12.7% to 13.1%, so accuracy alone couldn't decide.",
          ],
          [
            "Chose Whisper as the second model",
            "What mattered was whether a second model writes something different when the first is wrong. Whisper caught 40% of Qwen3-ASR's mistakes; another Mandarin model caught only 11 to 13%.",
          ],
          [
            "Built the pipeline",
            "Recordings are cut at natural pauses, Qwen3-ASR writes the transcript, Whisper transcribes the same passages, and every line where they disagree is marked. Claude then fixes names and terms using a glossary, and every correction can be undone.",
          ],
          [
            "Detected language per segment",
            "The first public expose, an English presentation with a Korean Q&A, came out entirely as Indonesian. With language detected per segment, disagreement on those parts dropped from 87% to 5%.",
          ],
          [
            "Kept the faster settings",
            "Full-precision models and longer audio chunks made no measurable difference, so I kept the faster settings.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "14% fewer errors in Mandarin and up to 45% fewer in Indonesian than a single model, in internal testing",
          "The speech models run locally, so recordings never leave the machine",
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
      "Fine-tuned from an **LJSpeech** checkpoint",
      "**4.94 hours** of Indonesian-Korean speech",
      "PESQ **+36.4%**, MCD **−28.2%**",
    ],
    overview:
      "My research project at KAIST's STATHT Lab. I fine-tuned a pretrained DiffWave vocoder on 4.94 hours of Indonesian-Korean speech, to see whether it could be a low-resource alternative to BigVGAN, the vocoder the lab's text-to-speech pipeline already used.",
    sections: [
      {
        heading: "The problem",
        text: "DiffWave is usually trained on large datasets such as LJSpeech, around 24 hours of speech, with plenty of compute behind it. Students and small labs rarely have either. I wanted to know how far a small dataset and one free Colab GPU could go.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Studied the model",
            "Before training, I worked through the math, following how the input moves through each equation, to see where the architecture could be changed.",
          ],
          [
            "Prepared the data",
            "2,009 audio files split into 1,607 for training, 200 for validation, and 202 for testing, with a mel-spectrogram computed for each.",
          ],
          [
            "Fine-tuned the checkpoint",
            "Started from DiffWave pretrained on LJSpeech and trained about 5,000 more steps. The free GPU kept disconnecting, so I saved a checkpoint every epoch (100 steps) and resumed from there.",
          ],
          [
            "Generated and compared",
            "Produced audio for all 202 test utterances with the pretrained and fine-tuned models, using 6-step fast sampling instead of 200, and compared each with BigVGAN's output using MCD, PESQ, and STOI.",
          ],
          [
            "Wrote it up",
            "There was no time for a listening test or a hyperparameter search, so I kept the reference defaults, relied on objective metrics, and documented the limits in a research report.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "MCD dropped from 5.820 to 4.180 dB, 28.2% lower than the pretrained model",
          "PESQ rose from 1.701 to 2.320, 36.4% higher, and STOI from 0.872 to 0.925",
          "A vocoder trained on English doesn't carry over to another language on its own, but a little fine-tuning closes much of the gap",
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
      "**50,400** tweets from one academic year",
      "**2,071** labeled by three annotators, Fleiss' Kappa **0.8268**",
      "F1 of **77.17%** with IndoBERT alone",
    ],
    overview:
      "My undergraduate thesis. A model that tells whether a tweet from an Indonesian university student expresses academic stress, and a test of whether two linguistic indicators adapted from LIWC help IndoBERT do it better.",
    sections: [
      {
        heading: "The problem",
        text: "Students vent about coursework, exams, and thesis revisions on X far more than anyone could read by hand. Research on this for Indonesian students is scarce, and earlier studies disagree on whether LIWC features add anything to a transformer model. The aim was to read patterns in language, not to diagnose anyone.",
        points: [
          "Social media text is messy: retweets, duplicates, ads, slang, and tweets that only look academic",
          "Stress is often implicit, sarcastic, or wrapped in a joke",
        ],
      },
      {
        heading: "What I did",
        steps: [
          [
            "Collected the tweets",
            "Scraped 50,400 tweets posted between 1 August 2024 and 31 July 2025 with five keywords: kuliah, matkul, dosen, IPK, and UKT.",
          ],
          [
            "Cleaned the data",
            "Rules removed duplicates, retweets, other languages, joki ads, promotions, and tweets about school, work, or marriage, and I checked the unclear ones by hand. Slang and repeated letters were normalized, but stopwords stayed, since IndoBERT reads the whole sentence. That left 36,355 tweets.",
          ],
          [
            "Built the labeled set",
            "Three annotators labeled a 10% sample with written guidelines. About 1,500 of the 3,636 tweets were still irrelevant, which left 2,071 labeled tweets (893 stress, 1,178 non-stress), with a Fleiss' Kappa of 0.8268.",
          ],
          [
            "Compared two models",
            "A baseline IndoBERT, and one that adds the share of first-person singular pronouns and negative words to its sentence vector. Both were tuned with Optuna over 30 trials, trained with class weights and early stopping, and tested on the same 415 tweets.",
          ],
          [
            "Tested the difference",
            "McNemar's test checked whether the gap was real, and the better model was run on the 32,719 unlabeled tweets.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "IndoBERT reached an F1-score of 77.17%, against 74.51% with the LIWC features, a gap just short of significance (p = 0.0518)",
          "Stress tweets used more first-person singular pronouns and negative words, but word counts can't tell a complaint from a joke",
          "The model flagged 39.3% of unlabeled tweets as academic stress, from 36.2% in January 2025 to 41.7% in February 2025",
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
      "Syncs articles **five times a day**",
      "Groups articles on one event into a **story**",
      "**Ask AI** answers only from its own database, with sources",
    ],
    overview:
      "The team follows news on Indonesian listed companies every day. The Omaha News brings those articles into one place, keeps track of the companies we cover, and turns the important stories into messages for our WhatsApp groups.",
    sections: [
      {
        heading: "The problem",
        text: "Articles were already collected into a Google Sheet, 90 to 220 every working day. A spreadsheet stores news well, but it's hard to read first thing in the morning, and the question each day is simple: what happened to our companies, and what should I read first?",
        points: [
          "Only about 9% of articles mention the companies we cover",
          "One event is often written up by five to ten outlets",
          "Some covered companies get only a handful of stories a month",
        ],
      },
      {
        heading: "What I did",
        steps: [
          [
            "Kept the sheet as the source",
            "The app copies the sheet into its own database five times a day and never writes back to it.",
          ],
          [
            "Designed the layout",
            "After trying and dropping several directions, I laid it out like a newspaper: our companies on the front page, the rest of the market inside, and pages that stay useful on quiet days instead of filling with empty boxes.",
          ],
          [
            "Grouped articles into stories",
            "Related articles from different outlets become one story, and the WhatsApp Digest turns each story into a message ready to send.",
          ],
          [
            "Added Ask AI",
            "Ask AI answers only from articles in the database, searches all of them when it needs to, and backs each answer with numbered sources. Anything cited from outside that data is dropped.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "A morning briefing and a ready-to-send digest for the research team",
          "Reachable only through a private network, with a daily database backup",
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
    outcome: "Replies counted automatically, unclear ones held for a person to review",
    image: "assets/images/projects/replyline.jpg",
    tags: ["Node.js", "Express", "SQLite", "React"],
    highlights: [
      'Counts "1", "1." or "satu" as **one answer**',
      "Unclear replies wait for **review**",
      "Paced sending with a **daily cap** and opt-out",
    ],
    overview:
      "Replyline sends one question to a list of people on WhatsApp, records each numbered reply against their name, and shows who has answered, who hasn't, and who might need another message.",
    sections: [
      {
        heading: "The problem",
        text: 'At BPS Kota Kediri, I saw how people were asked to help with surveys. Someone messaged dozens of people one by one asking "are you available?", then kept a spreadsheet of who said yes, who said no, and who never replied.',
      },
      {
        heading: "What I did",
        steps: [
          [
            "Built the first version",
            "The first version sent the invitation and read replies of 1 or 2. It worked, but its summary could say three people hadn't answered while the list showed none, and any reply other than yes or no was lost.",
          ],
          [
            "Built it around surveys",
            "Each survey has its own message and two to nine answers, each with its own thank-you.",
          ],
          [
            "Counted clear replies only",
            'A reply that clearly points to one answer is counted, whether it\'s "1", "1.", or the word "satu". Anything unclear waits under Needs a look instead of being guessed.',
          ],
          [
            "Paced the sending",
            'Messages go out one at a time, a few seconds apart, only during sending hours and up to a daily limit. Anyone who replies "stop" is never messaged again.',
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Every count comes from one definition, and a test checks each number against its list",
          "Unclear replies go to a person instead of a guess",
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
    outcome: "Twelve awardees in one file, each with their own read-only progress file",
    image: "assets/images/projects/squad-tracker.jpg",
    tags: ["Google Sheets", "Apps Script"],
    highlights: [
      "Tracks classes, mentoring, tasks, and quizzes **by month**",
      "**Lateness** from each session's start time",
      "A file per awardee, **refreshed every 15 minutes**",
    ],
    overview:
      "As a mentor, I follow twelve awardees through monthly classes, mentoring sessions, reflections, tasks, and quizzes. Squad Tracker keeps all of it in one Google Sheets file, and gives each awardee a read-only file with their own progress, updated every 15 minutes. The screenshots use made-up names and data.",
    sections: [
      {
        heading: "The problem",
        text: "Every month brings five activities, each with its own date and deadline, and the records live in different places, from attendance data to form responses. What I needed each month was a quick answer: who is on track, and who needs a reminder?",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Built a monthly dashboard",
            "The dashboard shows every awardee and every activity for the month, marked done, late, missed, or pending. Ticking a month updates every tab.",
          ],
          [
            "Worked out lateness",
            "The calendar is built from the schedule, and attendance records the arrival time, so lateness is worked out from each session's start time.",
          ],
          [
            "Added data checks",
            "Several sources mean small mistakes pile up quietly, so it names what needs a look. A replacement task is matched to the missed session by date, a date without a time turns red, and an awardee who withdraws stays on the roster, struck through.",
          ],
          [
            "Made a file for each awardee",
            "Each one sees only their own progress and the squad's schedule, with squadmates listed without IDs or contacts. My file holds student IDs and contacts; theirs don't. It also works on a phone.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "Twelve awardees tracked in one file, refreshed every 15 minutes",
          "A date and time picker in its own menu, so every date is entered the same way",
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
    outcome: "117 editions archived, with blank pages caught before upload",
    image: "assets/images/projects/epaper-archive.jpg",
    tags: ["Python", "Playwright", "FastAPI", "Google Drive API", "React"],
    highlights: [
      "Saves a page only when **three checks** agree",
      "Retries after **15 min, 1 h, and 3 h**",
      "**117 editions** archived",
    ],
    overview:
      "A daily newspaper publishes its e-paper as a page-flip viewer with no download button. E-paper Archive saves each edition as one PDF in Google Drive, filed by date, with a calendar that shows which days are saved and which are missing.",
    sections: [
      {
        heading: "The problem",
        text: "Keeping an archive meant opening each edition and saving the pages by hand. All I wanted to know each morning was whether any day was missing.",
        points: [
          "The viewer can take more than 45 seconds to draw a page",
          "The first scraper waited only three and a half",
          "A check of 105 archived PDFs found two editions with blank pages",
        ],
      },
      {
        heading: "What I did",
        steps: [
          [
            "Built the first version",
            "The first version archived 117 editions dated June to December 2026, but grew into five services for one daily task.",
          ],
          [
            "Rebuilt it as one process",
            "I turned it into a single process, with the month's calendar as the main screen.",
          ],
          [
            "Checked every page before saving",
            "A page is saved only when the page counter, the loaded image, and a pixel check all agree. An edition that stays blank fails instead of being uploaded.",
          ],
          ["Added retries", "Failed editions try again after 15 minutes, an hour, and three hours."],
          [
            "Removed a check that only cost time",
            "A second check that downloaded every PDF again added nothing once the first was reliable, so I took it out. Its similarity measure stayed: it tells a page caught mid-turn from two dense pages of legal notices.",
          ],
        ],
      },
      {
        heading: "Results",
        points: ["117 editions archived", "Blank pages caught before upload instead of discovered later"],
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
      { src: G + "bsi-insight-1.jpg", alt: "The main dashboard with ratings, sentiment, and alerts" },
      { src: G + "bsi-insight-2.jpg", alt: "Reviews with the most discussed topics" },
      { src: G + "bsi-insight-3.jpg", alt: "Sentiment trend with topics and keywords" },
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
    id: "hybrid-summarization",
    title: "Hybrid Summarization",
    date: "Jun 2025",
    type: "Research",
    role: "Researcher",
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
      "A research project on writing abstracts for scientific papers, testing whether BART-Large and TextRank work better together than either one alone.",
    sections: [
      {
        heading: "The problem",
        text: "Most summarization leans on either extracting sentences or generating new ones, and each has trade-offs. Scientific writing, with its long sentences and technical terms, makes those trade-offs sharper.",
      },
      {
        heading: "What I did",
        steps: [
          ["Built a small corpus", "109 NLP research articles scraped from ScienceDirect."],
          ["Found a baseline", "Compared five models before fine-tuning; BART-Large was strongest at ROUGE-1 0.343."],
          [
            "Combined the two approaches",
            "TextRank picks the key sentences as a guide, a fine-tuned BART-Large writes an abstract, and the two are passed through BART again. Each result is scored with ROUGE against the paper's real abstract.",
          ],
          ["Tested HierGNN", "A HierGNN variant added a document hierarchy on top."],
        ],
      },
      {
        heading: "Results",
        points: [
          "Fine-tuning alone raised ROUGE-1 from 0.343 to 0.433",
          "Adding TextRank reached 0.448, with ROUGE-2 0.114 and ROUGE-L 0.211",
          "HierGNN scored lower on every metric",
        ],
      },
    ],
    gallery: [],
    links: [{ label: "Write-up", href: PORTFOLIO + "hybrid-summarization" }],
  },
  {
    id: "fake-news-detection",
    title: "Fake News Detection",
    date: "Jan 2025",
    type: "Research",
    role: "Data scientist",
    context: "Final project, Data Mining course",
    outcome: "95.7% balanced accuracy with CatBoost",
    image: "assets/images/projects/fake-news-detection.jpg",
    tags: ["Python", "Word2Vec", "CatBoost", "scikit-learn"],
    highlights: [
      "**Word2Vec** embeddings with **SMOTE**",
      "954 real and 310 fake articles",
      "**CatBoost**, 95.7% balanced accuracy",
    ],
    overview:
      "My final project for Data Mining, from scraping news articles to a classifier that tells real news from fake.",
    sections: [
      {
        heading: "The problem",
        text: "Fake news spreads faster than corrections, and checking it by hand doesn't scale.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Collected the articles",
            "954 real articles from seven credible sources such as AP News, BBC, and Reuters, and 310 from seven known fake news sites.",
          ],
          [
            "Balanced and embedded them",
            "Cleaned, tokenized, and lemmatized each article, turned it into a Word2Vec vector, and used SMOTE because real articles outnumbered fake ones about three to one.",
          ],
          [
            "Compared three classifiers",
            "Linear SVM, Random Forest, and CatBoost, judged by balanced accuracy and the confusion matrix.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "CatBoost 95.7% balanced accuracy, against 91.9% for Random Forest and 87.6% for SVM",
          "36 of 39 fake articles caught, with one real article wrongly flagged",
          "Most errors came from satire read as real, non-English headlines, and sensational but legitimate stories flagged as fake",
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
  {
    id: "ksei-dashboard",
    title: "KSEI Investor Dashboard",
    date: "Jan 2025",
    type: "Analytics",
    role: "Data analyst and dashboard developer",
    context: "Built during my internship at BPS Kota Kediri",
    outcome: "Four years of PDF reports turned into a dashboard you can explore",
    image: "assets/images/projects/ksei-dashboard.jpg",
    tags: ["Next.js", "TypeScript", "React"],
    highlights: [
      "Figures extracted from **PDF reports**",
      "Monthly trends, growth, and volatility",
      "**4.3 million** new investors in 2024",
    ],
    overview:
      "A dashboard of four years of KSEI data on new investors, across the capital market, mutual funds, C-BEST, and government bonds (SBN).",
    sections: [
      {
        heading: "The problem",
        text: "KSEI data on new investors came up often in regional financial discussions, but it was only available as PDF reports, with no structured export.",
      },
      {
        heading: "What I did",
        steps: [
          [
            "Extracted the numbers",
            "Pulled the figures out of the PDFs and checked every one by hand before using it.",
          ],
          [
            "Built three views",
            "An overview with monthly trends, an analysis of growth and volatility, and a side-by-side comparison of categories.",
          ],
        ],
      },
      {
        heading: "Results",
        points: [
          "4.3 million new investors in 2024, with average monthly growth of 6%",
          "The capital market and mutual funds each had more than 1.7 million new investors",
          "Government bonds grew fastest, at 58.61%, despite the smallest base",
          "C-BEST was the most volatile, at 41.34%",
        ],
      },
    ],
    gallery: [
      { src: G + "ksei-dashboard-1.jpg", alt: "Assets by region with a monthly trend line" },
      { src: G + "ksei-dashboard-2.jpg", alt: "Growth of each investor category from 2021 to 2024" },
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
  IndoBERT: "pink",
  BART: "pink",
  "Speech recognition": "pink",
  "Speech synthesis": "pink",
  TextRank: "brown",
  Word2Vec: "brown",
};

// Cards shown before "Load more".
// Projects per page.
export const perPage = 6;
