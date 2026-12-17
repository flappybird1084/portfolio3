---
title: homegrown LLM
tagline: A transformer LM pretrained from scratch, then instruction-tuned. PyTorch.
source: https://github.com/flappybird1084/thonk-v1
demo: https://huggingface.co/spaces/flappybird1084/chatbot

order: 3
featured: yes
summary: A transformer language model pretrained from scratch, then instruction-tuned. Third in an eight-month line of from-scratch LMs, after an autocomplete model and a first chat model. You can chat with it in your browser.
image: /img/thonk.png
imageWidth: 450
imageAlt: Homegrown LLM text-generation playground
---

<img style="max-width: 100%" src="/img/thonk.png" width="450" alt="Homegrown LLM text-generation playground">

A transformer language model pretrained from scratch in PyTorch, then instruction-tuned to chat. It is the third in an eight-month line of from-scratch language models, after an [autocomplete model](https://github.com/flappybird1084/autocomplete) and a [first chat model](https://github.com/flappybird1084/chatbot), each one a little less wrong than the last.

The goal was never to compete with frontier models. It was to understand the whole stack by building it: tokenization, the transformer itself, a pretraining loop, and then supervised fine-tuning to turn a next-token predictor into something you can actually talk to. You can chat with the result in the live demo, hosted as a Hugging Face Space.
