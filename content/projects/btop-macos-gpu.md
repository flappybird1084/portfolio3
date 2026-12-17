---
title: btop, with macOS GPU
tagline: GPU telemetry in btop for Apple-Silicon PyTorch users, no sudo. C++.
source: https://github.com/flappybird1084/btop-macos-gpu

order: 9
featured: no
summary: GPU telemetry in btop for Apple Silicon PyTorch users, no sudo required. C++, because the original is.
image: /img/btop.png
imageWidth: 450
imageAlt: btop showing M3 Max CPU and GPU usage
---

<img style="max-width: 100%" src="/img/btop.png" width="450" alt="btop showing M3 Max CPU and GPU usage on macOS">

A fork of btop that adds Apple Silicon GPU telemetry to the terminal monitor, for the many PyTorch and MPS users on macOS who have no built-in way to watch GPU load while a model trains. It surfaces GPU usage alongside the CPU and memory panels btop already shows, and it does it without requiring sudo.

It is a small, practical tool that scratched my own itch: I wanted to see what my M3 Max's GPU was doing during training runs, in the same place I was already watching everything else.
