---
title: OpenAI parameter golf
tagline: Best language model under 16 MB: 1.5126 bits/byte in 600 seconds. PyTorch.
source: https://github.com/flappybird1084/parameter-golf

order: 5
featured: no
summary: OpenAI's challenge: train the best language model under 16MB. Mine reached 1.5126 bits/byte in a 600-second window on a single A5000, packed to 9.6MB with int8 + zlib.
image: /img/golf.jpg
imageWidth: 450
imageAlt: Parameter Golf training log: 600s wallclock, int8+zlib 9.6MB artifact, sliding-window BPB ~1.51
---

<img style="max-width: 100%" src="/img/golf.jpg" width="450" alt="Parameter Golf training log: 600s wallclock, int8+zlib 9.6MB artifact, sliding-window BPB ~1.51">

Parameter Golf is OpenAI's Model Craft Challenge: train the best language model that fits in a 16 MB artifact, evaluated by how well it compresses the FineWeb validation set, measured tokenizer-agnostically in bits per byte. It is essentially an L(N) scaling-law problem: get the lowest loss out of a fixed parameter budget, unconstrained by data or compute.

My entry reached 1.5126 bits per byte in a 600-second training window on a single A5000. Most of the work is in the compression and training tricks that let a tiny model punch above its size: aggressive low-precision quantization and quantization-aware training, parameter tying, and a tokenizer and data pipeline tuned for the budget.

It was a great forcing function for thinking about where a model actually spends its bits, and how much of a network you can throw away before the loss notices.
