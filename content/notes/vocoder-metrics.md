A vocoder turns a spectrogram back into audio. During my internship at KAIST, I compared a DiffWave vocoder before and after fine-tuning, using three metrics to measure the difference.

## The Three Metrics

| Metric | What it measures | Range | Better when |
| --- | --- | --- | --- |
| MCD | Spectral difference from the reference audio, in dB | 0 and up | Lower |
| PESQ | Predicted perceived quality | about 1 to 4.5 | Higher |
| STOI | How intelligible the speech is | 0 to 1 | Higher |

MCD is the only one that fits in a single formula. For each frame, it compares the mel-cepstral coefficients of the reference, $c_d$, with those of the generated audio, $\hat{c}_d$:

$$
\mathrm{MCD} = \frac{10}{\ln 10}\sqrt{2\sum_{d=1}^{D}\left(c_d - \hat{c}_d\right)^2}
$$

The score of an utterance is the average over all its frames.

## What the Results Showed

The model was fine-tuned on Indonesian-Korean speech and tested on 202 utterances.

![MCD, PESQ, and STOI of the pretrained and fine-tuned DiffWave](assets/images/notes/vocoder-evaluation-results.jpg "Average scores on 202 test utterances")

MCD decreased by 28.2% and PESQ increased by 36.4%. STOI changed the least, since the pretrained model was already at 0.872 and had little room to improve.

## Things to Remember

- Check the direction first, since a lower MCD is better while PESQ and STOI should be higher
- Always state what the audio is compared with. Here the reference was BigVGAN's output, so the scores measure similarity to it
- Use more than one metric, since each covers a different aspect of the audio
- Metrics don't replace a listening test, which this project didn't include

The full comparison is in the [research report](assets/files/notes/diffwave-bigvgan-report.pdf).
