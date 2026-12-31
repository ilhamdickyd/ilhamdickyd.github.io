// Projects, in display order. The same facts as the portfolio write-ups, shorter and more technical.
// highlights: card bullets, **text** renders bold.
// sections: shown in the project window in this order: The problem, What I did, What I learned (optional), Results.
//   Each section has text, points (a bullet list), steps (numbered: plain sentences, or [label, text] pairs in older entries), or a mix.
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
    outcome: "Multilingual transcription and translation app",
    image: "assets/images/projects/transcriber.jpg",
    tags: ["Speech Recognition", "Python", "Qwen3-ASR", "Whisper"],
    highlights: [
      "Handles recordings that **switch languages**",
      "**Qwen3-ASR** transcribes, **Whisper** checks",
      "Up to **45%** fewer errors than a single model",
    ],
    overview:
      "An internal application that transcribes, reviews, and translates recordings for the research team at Omaha Investments. It works in Indonesian, English, Mandarin, and Korean.",
    sections: [
      {
        heading: "The problem",
        text: "While supporting the research team at Omaha Investments, I noticed that transcribing recordings from public exposes, General Meetings of Shareholders (GMS), and other corporate activities was a recurring task. Manual transcription was time-consuming, especially when a recording involved different languages.",
      },
      {
        heading: "How it works",
        steps: [
          "Users upload audio or video files, provide YouTube links, or submit recordings through a designated inbox folder.",
          "Voice Activity Detection (VAD) divides each recording into segments of up to 25 seconds, and the language is detected for each segment.",
          "Qwen3-ASR 1.7B generates the primary transcript and Whisper large-v3 provides an independent result. Among the models tested as a second check, Whisper found the most errors.",
          "The application compares both transcripts, highlights differences, and uses a language model for refinement and translation. Users can listen to the original audio, edit sentences, and use custom glossaries for specialized terminology.",
          "Reviewed transcripts can be exported into Word, plain text, translated text, and SRT subtitle formats.",
        ],
      },
      {
        heading: "What I learned",
        text: "A reliable AI application involves more than capable models. Audio processing, output verification, and the user workflow are equally important.",
      },
      {
        heading: "Results",
        points: [
          "Up to 45% fewer errors than a single model in internal testing",
          "Transcription, review, and document preparation in one application",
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
        alt: "Marked lines with Whisper's version and the suggested corrections next to the translation",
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
    outcome: "Fine-tuned DiffWave model for speech synthesis",
    image: "assets/images/projects/diffwave-bigvgan.jpg",
    tags: ["Diffusion Models", "Speech Synthesis", "Python", "PyTorch"],
    highlights: [
      "**Diffusion model** applied to speech synthesis",
      "**4.94 hours** of Indonesian-Korean speech",
      "PESQ **+36.4%**, MCD **−28.2%** over the pretrained model",
    ],
    overview:
      "Research internship project at KAIST's Department of Mathematical Sciences on how mathematics is applied in diffusion models. It fine-tunes DiffWave and compares it with BigVGAN.",
    sections: [
      {
        heading: "The problem",
        text: "DiffWave, a diffusion model for audio, is commonly trained on around 24 hours of speech. This project had less than five hours of Indonesian-Korean speech, so the goal was to see how well the model could perform with limited data.",
      },
      {
        heading: "What I did",
        steps: [
          "The project began with DDPM (Ho et al., 2020), covering the forward process, the reverse process, and the noise-prediction objective.",
          "DiffWave keeps the same objective, replaces the U-Net with dilated convolutions, and is conditioned on a mel-spectrogram.",
          "The dataset has 4.94 hours of speech in 2,009 files, divided into 1,607 for training, 200 for validation, and 202 for testing.",
          "The model was fine-tuned for about 5,000 steps from a checkpoint pretrained on English speech (LJSpeech), using a free Google Colab GPU. Checkpoints were saved every 100 steps so training could resume after a disconnection.",
          "The pretrained and fine-tuned models were compared using MCD, PESQ, and STOI, with BigVGAN's output as the reference.",
        ],
      },
      {
        heading: "What I learned",
        text: "A long derivation leads to a simple training objective, which is predicting the noise added to the data. Understanding this connection made it clearer which parts of the model could be modified.",
      },
      {
        heading: "Results",
        points: [
          "PESQ from 1.701 to 2.320 (+36.4%)",
          "MCD from 5.820 to 4.180 dB (−28.2%)",
          "STOI from 0.872 to 0.925",
          "The scores measure similarity to BigVGAN's output, and there was no listening test",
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
    outcome: "IndoBERT model for academic stress classification",
    image: "assets/images/projects/academic-stress.jpg",
    tags: ["NLP", "IndoBERT", "Python", "PyTorch"],
    highlights: [
      "**50,400** tweets collected, **36,355** after cleaning",
      "**2,071** labeled by three annotators, Fleiss' Kappa **0.8268**",
      "F1-score of **77.17%** with IndoBERT",
    ],
    overview:
      "Undergraduate thesis on recognizing academic stress in Indonesian students' tweets, covering the full process from data collection to model evaluation.",
    sections: [
      {
        heading: "The problem",
        text: "I am interested in social issues such as education, health, and the environment, and wanted my thesis to connect them with data science. Many students share their academic experiences on X (Twitter), but research on academic stress in Indonesia was still limited. This thesis also tests whether two linguistic features associated with distress, first-person pronouns and negative words, could improve IndoBERT.",
      },
      {
        heading: "What I did",
        steps: [
          "A total of 50,400 tweets were collected from August 2024 to July 2025, using the keywords kuliah, matkul, dosen, IPK, and UKT.",
          "Filtering rules and manual checks removed duplicates, advertisements, and unrelated posts, leaving 36,355 tweets.",
          "Three annotators followed written guidelines, giving 893 stress and 1,178 non-stress tweets with a Fleiss' Kappa of 0.8268.",
          "Two versions were trained, IndoBERT alone and IndoBERT with the two features added before the final layer. Both were tuned with Optuna over 30 trials.",
          "Both versions were tested on the same 415 tweets using McNemar's test.",
        ],
      },
      {
        heading: "What I learned",
        text: "Building a model is only one part of the process. Decisions made while collecting, cleaning, and labeling the data affect what the model can learn.",
      },
      {
        heading: "Results",
        points: [
          "F1-score of 77.17% with IndoBERT alone",
          "F1-score of 74.51% with the two features, a difference that wasn't statistically significant (p = 0.0518)",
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
    role: "Full-stack developer",
    context: "Internal project at Omaha Investments",
    outcome: "News monitoring and analysis dashboard",
    image: "assets/images/projects/omaha-news.jpg",
    tags: ["Dashboard", "Python", "FastAPI", "React"],
    highlights: [
      "Articles from **19 news outlets** in one dashboard",
      "Reports of the same event become **one story**",
      "**Ask AI** answers with cited sources",
    ],
    overview:
      "An internal news dashboard that helps the team at Omaha Investments follow the companies we cover and share important updates.",
    sections: [
      {
        heading: "The problem",
        text: "The team needs news about the companies we cover as quickly and accurately as possible, but the information was spread across many news outlets. Even after the articles were collected in a spreadsheet, finding the relevant ones still took time.",
      },
      {
        heading: "How it works",
        steps: [
          "Articles from 19 news outlets are gathered in Google Sheets and copied into the database five times a day.",
          "Each article is matched to the companies it mentions, labeled by sentiment and topic, and grouped with other reports of the same event.",
          "The companies we cover appear first, followed by the wider market.",
          "Selected stories become short English summaries with article links, ready to be sent through WhatsApp.",
          "For Ask AI, every article is indexed in the database. The model searches the index, reads only the most relevant articles, and answers with links to its sources, while figures are calculated directly from the database.",
        ],
      },
      {
        heading: "What I learned",
        text: "Collecting information is only the first step. Building Ask AI also taught me that a good answer depends on finding the right articles first.",
      },
      {
        heading: "Results",
        points: [
          "Daily briefing on the companies we cover",
          "Company pages with past news and sentiment",
          "Weekly trends and CSV export for further analysis",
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
    id: "sayline",
    title: "Sayline",
    date: "Dec 2026",
    type: "Software",
    role: "Full-stack developer",
    context: "Personal project",
    outcome: "Multilingual video subtitling app",
    image: "assets/images/projects/sayline.jpg",
    tags: ["Speech Recognition", "Python", "Qwen3-ASR", "React"],
    highlights: [
      "Adds **Indonesian subtitles** to videos",
      "Works with **six languages**",
      "**MOSS** transcribes, **Qwen3-ASR** catches missed speech",
    ],
    overview:
      "An application that translates videos in other languages into Indonesian and adds the subtitles automatically. It works with Mandarin, Japanese, Korean, Thai, Filipino, and English. The screenshots use sample clips from Wikitongues (CC BY-SA 4.0).",
    sections: [
      {
        heading: "The problem",
        text: "Videos in several languages are difficult to follow without subtitles. Making them manually means transcribing each sentence, translating it, and matching it to the right moment in the video.",
      },
      {
        heading: "How it works",
        steps: [
          "Users add a video file or paste a YouTube link.",
          "MOSS-Transcribe-Diarize writes down what is said and when, while Qwen3-ASR provides a second transcript to catch missed speech.",
          "Repeated or made-up text, which speech models can produce over music, is removed.",
          "A language model reads the full transcript to understand its context, translates it into Indonesian, and checks the numbers and names.",
          "Each subtitle is kept to two lines of up to 42 characters and matched to the speech.",
          "Every step is saved, so an interrupted video continues from where it stopped.",
        ],
      },
      {
        heading: "What I learned",
        text: "Test data can't replace real recordings. Covering printed subtitles worked well on the images I made for testing, but on a real clip a poster on the wall was mistaken for a subtitle.",
      },
      {
        heading: "Results",
        points: [
          "Transcription, translation, and playback in one application",
          "A transcript in both languages, with chapters and a short summary",
          "Export to video, SRT, Word, and plain text",
        ],
      },
    ],
    gallery: [
      { src: G + "sayline-1.jpg", alt: "The front page, with a subtitle shown on a sample scene" },
      { src: G + "sayline-2.jpg", alt: "The Watch page, with Indonesian subtitles and a transcript that follows the video" },
      { src: G + "sayline-3.jpg", alt: "The Videos page, with the last video watched and its chapters" },
      { src: G + "sayline-4.jpg", alt: "Editing one sentence, with the original text above the translation" },
    ],
    links: [{ label: "Write-up", href: PORTFOLIO + "sayline" }],
  },
  {
    id: "replyline",
    title: "Replyline",
    date: "Jan 2025",
    type: "Software",
    role: "Full-stack developer",
    context: "Internship at BPS Kota Kediri",
    outcome: "WhatsApp survey and response tracking app",
    image: "assets/images/projects/replyline.jpg",
    tags: ["Automation", "WhatsApp", "Node.js", "React"],
    highlights: [
      "Sends **one question** to many people",
      "Records **numbered replies** automatically",
      "Keeps unclear replies for **review**",
    ],
    overview:
      "A WhatsApp application that sends one question to many people and records their answers automatically. I started it during my internship at BPS Kota Kediri, the city's statistics office.",
    sections: [
      {
        heading: "The problem",
        text: "Badan Pusat Statistik (BPS) recruits field partners to help carry out its surveys. During my internship, I noticed that confirming their availability was a repetitive task. Each person had to be contacted individually on WhatsApp, and every answer was recorded by hand.",
      },
      {
        heading: "What I did",
        steps: [
          "The first version sent the question and recorded replies of 1 or 2, while other replies were not recorded.",
          "Each survey can now have two to nine possible answers, and variations such as \"1.\" and \"satu\" (one) are recognized.",
          "When a reply is unclear, the application asks once more, then moves it to a review list if it still can't be read.",
          "Messages go out one at a time, within set hours and a daily limit.",
          "The summary and the list now follow the same rule, supported by an automated test.",
        ],
      },
      {
        heading: "What I learned",
        text: "Automation still needs a place for human judgment. A wrong guess could record someone as available when they never agreed.",
      },
      {
        heading: "Results",
        points: [
          "Clear replies recorded without manual entry",
          "A dashboard of who has answered, what they chose, and who still needs a reminder",
          "Results that can be exported to Excel",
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
    role: "Automation developer",
    context: "Mentoring in the BSI Scholarship Unggulan 2026 program",
    outcome: "Automated attendance and assignment tracker",
    image: "assets/images/projects/squad-tracker.jpg",
    tags: ["Automation", "Google Sheets", "Apps Script"],
    highlights: [
      "One **personal file** for each mentee",
      "Updated **every 15 minutes**",
      "Checks for **mismatched records**",
    ],
    overview:
      "A Google Sheets tracker that brings attendance, assignments, and monthly progress into one place. It was made for my squad in the BSI Scholarship Unggulan 2026 program, where I am a mentor. The screenshots use made-up names and data.",
    sections: [
      {
        heading: "The problem",
        text: "Records for classes, mentoring sessions, assignments, and quizzes were spread across several links, and each mentee had to find their own name in every file.",
      },
      {
        heading: "How it works",
        steps: [
          "Attendance and submissions are taken from the program's data, and each activity is marked as done, late, missed, or pending.",
          "Google Apps Script updates a read-only file for each mentee every 15 minutes.",
          "A mentor dashboard shows the progress of the whole squad by month, making it easier to see who needs a reminder.",
          "Automatic checks point out mistyped student IDs and replacement assignments filed under the wrong month.",
          "Student IDs and contact details are not included in the personal files.",
        ],
      },
      {
        heading: "What I learned",
        text: "A tool should be designed around the people who use it. A mentor needs an overview, while a mentee only needs their own progress and next steps.",
      },
      {
        heading: "Results",
        points: [
          "Each mentee sees what has been completed and what still needs attention",
          "Late and missed activities are recorded by month for evaluation",
          "A calendar of classes, sessions, and deadlines",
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
    context: "Internal project at Omaha Investments",
    outcome: "Automated newspaper archiving system",
    image: "assets/images/projects/epaper-archive.jpg",
    tags: ["Automation", "Python", "Playwright", "Google Drive"],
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
        text: "The team analyzes a daily newspaper published in an online viewer. Every page had to be captured with a screenshot before the analysis could begin, and the text could become blurry when zoomed in.",
      },
      {
        heading: "What I did",
        steps: [
          "Users paste the link of one or more editions, and Playwright opens each one and goes through every page.",
          "The first version used screenshots. Downloading the original page images made the text sharper and the process faster.",
          "Some pages took more than 45 seconds to load, and two of the first 105 PDFs I checked contained blank pages. The application now confirms that each page has fully loaded.",
          "A failed edition is tried again after 15 minutes, one hour, and three hours.",
          "The first version ran five separate services, which were replaced with a single application.",
        ],
      },
      {
        heading: "What I learned",
        text: "An automated process can finish without an error and still produce an incomplete result, so checking the output has to be part of the system.",
      },
      {
        heading: "Results",
        points: [
          "High-resolution PDFs that stay readable when zoomed in",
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
    id: "indonesia-province-clustering",
    title: "Indonesia Province Clustering",
    date: "Jun 2025",
    type: "Analytics",
    role: "Data analyst",
    context: "Group project, Spatial Data Analysis course",
    outcome: "Interactive dashboard of provincial development profiles",
    image: "assets/images/projects/indonesia-province-clustering.jpg",
    tags: ["Dashboard", "K-Means", "Python", "Next.js"],
    highlights: [
      "**34 provinces**, with data from 2010 to 2023",
      "**Three clusters**, Silhouette Score **0.474**",
      "**Interactive map** with a profile of each cluster",
    ],
    overview:
      "Group course project that clusters Indonesia's 34 provinces using data from Statistics Indonesia (BPS). In a team of five, I handled the standardization and K-Means clustering, then built the dashboard as a follow-up.",
    sections: [
      {
        heading: "The problem",
        text: "Poverty, spending, and human development differ widely between Indonesian provinces, while development policy is often applied uniformly. Looking at one indicator at a time doesn't show which provinces face similar conditions.",
      },
      {
        heading: "What I did",
        steps: [
          "Poverty, expenditure, and HDI were averaged by province over 2010 to 2023, then standardized with Z-scores.",
          "The Elbow Method narrowed the number of clusters to three or four, and the Silhouette Score was highest at three.",
          "The first version used seven clusters because missing data for Kalimantan Utara in 2010 to 2012 were counted as zeros. Those years were then treated as missing and the analysis was recalculated.",
          "The dashboard was built with Next.js and Leaflet. Simplifying the province outlines reduced the map file from 170 MB to under 2 MB.",
        ],
      },
      {
        heading: "What I learned",
        text: "A result can look convincing and still come from an error in the data. Unusual results need to be checked against the source data before they are interpreted.",
      },
      {
        heading: "Results",
        points: [
          "Three clusters had a Silhouette Score of 0.474, compared with 0.421 for seven",
          "Five provinces in the most prosperous cluster, with an average poverty rate of 6.95% and an HDI of 76.15",
          "Nusa Tenggara Timur, Papua, and Papua Barat in the most vulnerable cluster, with 25.19% and 61.54",
          "The other 26 provinces close to the national average, with 10.79% and 68.89",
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
      { label: "Live dashboard", href: "https://indonesia-province-clustering.vercel.app/" },
      { label: "Code", href: "https://github.com/ilhamdickyd/indonesia-province-clustering" },
      {
        label: "Report",
        href: "https://portfolio-ilham.vercel.app/files/reports/Indonesia_Welfare_Clustering_Report.pdf",
      },
    ],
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
  "Next.js": "blue",
  "K-Means": "orange",
  PostgreSQL: "purple",
  Playwright: "red",
  "Google Drive": "yellow",
  "Apps Script": "yellow",
  Transformers: "pink",
  IndoBERT: "pink",
  NLP: "pink",
  "Qwen3-ASR": "pink",
  Whisper: "pink",
  "Speech Recognition": "purple",
  "Speech Synthesis": "purple",
  "Diffusion Models": "purple",
  Automation: "purple",
  Dashboard: "purple",
  WhatsApp: "green",
};

// Projects per page.
export const perPage = 6;
