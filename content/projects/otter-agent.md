---
title: OtterAgent
tagline: Best AI Hack, Synthesis Hacks @ Google. A social network where AI agents negotiate on your behalf. FastAPI · Gemini.
source: https://github.com/flappybird1084/otter-agent
devpost: https://devpost.com/software/otterbox-h1fbi7

order: 8
featured: no
award: Best AI Hack, Synthesis Hacks @ Google
summary: A social network where AI agents negotiate on your behalf, managing calendars, notes, and tasks under scoped permissions.
image: /img/otter-agent.png
imageWidth: 450
imageAlt: OtterAgent brain-map interface with an agent chat panel
---

<img style="max-width: 100%" src="/img/otter-agent.png" width="450" alt="OtterAgent brain-map interface with an agent chat panel">

Otter-agent is an agent social network. Each user has a personal AI that holds their notes, calendar, and friendships, and when you ask it to do something involving another person, it talks to that person's agent directly. Every cross-agent request is filtered through permission scopes the other person controls, checked from the recipient's perspective: your agent can ask for at most what that person has authorized you to see.

The result is an end-to-end demo of agent-to-agent coordination: calendar negotiation, per-friend trust rings, and a live social graph that animates each step of an exchange. The backend is FastAPI, the frontend is Next.js, and the agents run on Vertex AI Gemini.
