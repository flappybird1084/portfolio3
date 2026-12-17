---
title: Vesta, surveillance engine
tagline: Multi-camera theft detection with YOLO triggers and VLM threat scoring. Flask · YOLO · llama.cpp.
source: https://github.com/flappybird1084/vesta

order: 7
featured: no
summary: Built for my high school to deter and detect theft across multiple cameras. YOLO triggers recording on people; a vision-language model scores each clip for threats and makes the archive searchable in plain language. Runs entirely on local hardware, no cloud.
image: /img/vesta.png
imageWidth: 450
imageAlt: Vesta recordings library with AI threat scores
---

<img style="max-width: 100%" src="/img/vesta.png" width="450" alt="Vesta recordings library with AI threat scores">

Vesta is a single-page Flask app that turns an RTSP camera, or any uploaded video, into a small local security-camera platform: live person detection, autonomous threat-triggered recording, a recordings library with AI threat scoring, and natural-language search. I built it for Stratford Preparatory to deter and detect theft across multiple cameras, and it runs entirely on local hardware with no cloud.

YOLO does the cheap person and motion gating. When the system is armed, a person dwelling on the live feed triggers autonomous recording, and the clip is queued for analysis. A llama.cpp vision model, a Qwen-style VLM, handles the higher-level threat assessment.

## how analysis works

YOLO filters the frames that contain people, biased toward high-motion samples. Those frames are tiled into 4x4 temporal mosaics spanning the clip's timeline. Each mosaic is captioned by the vision model, and a final pass scores the clip from 0 to 100 and writes a plain-language threat assessment. The result is a recordings library you can search in plain English, like "people tampering with the water heater," and get back the clips that match.
