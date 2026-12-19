A vocoder turns a spectrogram back into audio. During my internship at KAIST I compared a fine-tuned DiffWave vocoder with its pretrained version, and most of the work came down to reading three numbers correctly.

> 💡 Every number below is a comparison with the pretrained model, not with BigVGAN.

## The three metrics

| Metric | What it measures                                                          | Range                     |
| ------ | ------------------------------------------------------------------------- | ------------------------- |
| MCD    | Distance between the mel-cepstra of generated and reference speech, in dB | 0 and up, lower is closer |
| PESQ   | Predicted perceived quality, from the ITU-T P.862 standard                | about 1 to 4.5            |
| STOI   | Short-time objective intelligibility                                      | 0 to 1                    |

MCD compares the spectral shape frame by frame. For one frame with $D$ mel-cepstral coefficients, where $c_d$ comes from the reference and $\hat{c}_d$ from the generated audio:

$$
\mathrm{MCD} = \frac{10}{\ln 10}\sqrt{2\sum_{d=1}^{D}\left(c_d - \hat{c}_d\right)^2}
$$

The score for an utterance is the average over its aligned frames. PESQ tries to predict what a listener would rate. STOI only asks whether the words stay understandable, which is why it moves the least.

## What I saw

![Evaluation results: pretrained and fine-tuned DiffWave](assets/images/notes/vocoder-evaluation-results.jpg "MCD, PESQ, and STOI on 202 test utterances")

On 202 test utterances, fine-tuning on 4.94 hours of Indonesian-Korean speech moved MCD from 5.820 to 4.180 dB, PESQ from 1.701 to 2.320, and STOI from 0.872 to 0.925.

The pretrained model was already intelligible, so STOI had little room to grow. MCD and PESQ moved much more: a vocoder trained on English doesn't carry over well to another language on its own, but a little fine-tuning closes much of the gap.

## The full report

[Comparative Evaluation of DiffWave and BigVGAN Vocoders](assets/files/notes/diffwave-bigvgan-report.pdf)

## Things to remember

- Report the comparison point with every change ("over the pretrained model").
- MCD needs aligned frames; check the alignment method before comparing numbers across papers.
- One metric is never enough. Listen to a few samples next to the numbers.
