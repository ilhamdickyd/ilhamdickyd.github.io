// Research entries. A table and links are optional.
// A link that starts with # opens a page on this site, such as a project.

const FILES = "https://portfolio-ilham.vercel.app/files/Projects/";

export const research = [
  {
    title:
      "Academic Stress Classification of Indonesian University Students on Social Media X (Twitter) Using IndoBERT with LIWC-Based Linguistic Indicators",
    meta: "Undergraduate thesis, Universitas Airlangga, 2026. Supervised by Dr. Maryamah and Ratih Ardiati Ningrum.",
    points: [
      "Built a labeled set of 2,071 tweets from 50,400 collected over one academic year, with three annotators (Fleiss' Kappa 0.8268)",
      "Compared IndoBERT with and without two LIWC-based features on 415 held-out tweets",
      "Found no significant gain from the LIWC features (McNemar's test, p = 0.0518)",
    ],
    table: {
      head: ["Metric", "IndoBERT", "IndoBERT + LIWC"],
      rows: [
        ["Accuracy", "77.59%", "74.70%"],
        ["Precision", "77.16%", "74.48%"],
        ["Recall", "77.19%", "74.92%"],
        ["F1-score", "77.17%", "74.51%"],
      ],
    },
    links: [
      { label: "Research report", href: FILES + "Academic_Stress_Classification_IndoBERT_LIWC_Report.pdf" },
      { label: "Project", href: "#projects/academic-stress-indobert" },
    ],
  },
  {
    title:
      "Comparative Evaluation of DiffWave and BigVGAN Vocoders for Fine-tuned Text-to-Speech Synthesis with Limited Training Data",
    meta: "KAI-X Research Internship, STATHT Lab, KAIST, Jul to Aug 2026. Supervised by Prof. Hyonho Chun.",
    points: [
      "Fine-tuned a DiffWave vocoder, pretrained on LJSpeech, on 4.94 hours of Indonesian-Korean speech for about 5,000 steps",
      "Evaluated 202 test utterances against BigVGAN, using six-step fast sampling",
    ],
    table: {
      head: ["Metric", "Pretrained", "Fine-tuned", "Change"],
      rows: [
        ["MCD (dB)", "5.820", "4.180", "−28.2%"],
        ["PESQ", "1.701", "2.320", "+36.4%"],
        ["STOI", "0.872", "0.925", "+6.1%"],
      ],
    },
    links: [
      {
        label: "Research report",
        href:
          FILES +
          "Comparative_Evaluation_of_DiffWave_and_BigVGAN_Vocoders_for_Fine-tuned_Text-to-Speech_Synthesis_with_Limited_Training_Data.pdf",
      },
      { label: "Project", href: "#projects/diffwave-bigvgan" },
    ],
  },
];
