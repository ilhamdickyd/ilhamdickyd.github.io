// Research entries. A table is optional.

export const research = [
  {
    title: "Comparative Evaluation of DiffWave and BigVGAN Vocoders for Fine-tuned TTS with Limited Training Data",
    meta: "KAI-X Research Internship, STATHT Lab, KAIST, Jul to Aug 2026. Supervised by Prof. Hyonho Chun",
    points: [
      "Fine-tuned a DiffWave vocoder pretrained on LJSpeech with 4.94 hours of Indonesian-Korean speech (1,607 / 200 / 202 clips), about 5,000 steps",
      "Evaluated 202 test utterances with 6-step fast sampling against BigVGAN",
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
        href: "https://portfolio-ilham.vercel.app/files/Projects/Comparative_Evaluation_of_DiffWave_and_BigVGAN_Vocoders_for_Fine-tuned_Text-to-Speech_Synthesis_with_Limited_Training_Data.pdf",
      },
    ],
  },
  {
    title: "Classification of Academic Stress on Twitter Using IndoBERT with LIWC-based Linguistic Indicators",
    meta: "Undergraduate thesis, Universitas Airlangga, 2026",
  },
];
