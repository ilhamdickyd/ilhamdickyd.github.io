A vocoder turns a spectrogram back into audio. During my internship at KAIST, I compared a DiffWave vocoder before and after fine-tuning. Listening to every file is slow and subjective, so the comparison relied on three metrics: MCD, PESQ, and STOI. This note explains what each one measures and how to read the results.

## The Three Metrics

| Metric | What it measures | Range | Better when |
| --- | --- | --- | --- |
| MCD | Spectral difference from the reference audio, in dB | 0 and up | Lower |
| PESQ | Predicted perceived quality | about 1 to 4.5 | Higher |
| STOI | How intelligible the speech is | 0 to 1 | Higher |

### MCD

Mel-Cepstral Distortion compares the spectral shape of two recordings, which is closely related to how a voice sounds. For each frame, it compares the mel-cepstral coefficients of the reference, $c_d$, with those of the generated audio, $\hat{c}_d$:

$$
\mathrm{MCD} = \frac{10}{\ln 10}\sqrt{2\sum_{d=1}^{D}\left(c_d - \hat{c}_d\right)^2}
$$

The score of an utterance is the average over all its frames. Two recordings rarely line up perfectly, so the frames are first matched with Dynamic Time Warping (DTW). A score of 0 means the coefficients are identical.

### PESQ

Perceptual Evaluation of Speech Quality estimates the score a listener would give. It was developed for telephone speech, and it models how humans hear before comparing the two signals. This makes it sensitive to noise and distortion that a listener would notice.

### STOI

Short-Time Objective Intelligibility estimates how much of the speech can be understood. It compares how the loudness of each frequency band changes over short segments. Speech can sound unnatural and still have a high STOI, as long as the words remain clear.

## What the Results Showed

The model was pretrained on English speech, then fine-tuned on 4.94 hours of Indonesian-Korean speech. Both versions generated the same 202 test utterances, and BigVGAN's output was used as the reference.

![MCD, PESQ, and STOI of the pretrained and fine-tuned DiffWave](assets/images/notes/vocoder-evaluation-results.jpg "Average scores on 202 test utterances")

| Metric | Pretrained | Fine-tuned | Change |
| --- | --- | --- | --- |
| MCD (dB) | 5.820 | 4.180 | 28.2% lower |
| PESQ | 1.701 | 2.320 | 36.4% higher |
| STOI | 0.872 | 0.925 | 6.1% higher |

All three metrics improved, but they describe different things:

- The lower MCD shows that the spectrum moved closer to the reference
- PESQ improved the most, although 2.320 is still below the middle of its range
- STOI changed the least, since the pretrained model was already at 0.872 and had little room to improve

Read together, the pretrained model already produced understandable speech, and fine-tuning mainly brought its sound closer to BigVGAN's output.

## Things to Remember

- Check the direction first, since a lower MCD is better while PESQ and STOI should be higher
- Always state what the audio is compared with. Here the reference was BigVGAN's output, so the scores measure similarity to it
- Use more than one metric, since each covers a different aspect of the audio
- Check how the frames were aligned before comparing MCD across papers
- Metrics don't replace a listening test, which this project didn't include

The full comparison is in the [research report](assets/files/notes/diffwave-bigvgan-report.pdf).
