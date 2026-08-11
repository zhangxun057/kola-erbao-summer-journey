# Kola & Erbao's Summer Journey

[简体中文](README.md) · [English](README.en.md)

[![Live Demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?style=flat-square)](https://zhangxun057.github.io/kola-erbao-summer-journey/)
[![GitHub Release](https://img.shields.io/github/v/release/zhangxun057/kola-erbao-summer-journey?style=flat-square)](https://github.com/zhangxun057/kola-erbao-summer-journey/releases)
[![GitHub stars](https://img.shields.io/github/stars/zhangxun057/kola-erbao-summer-journey?style=flat-square)](https://github.com/zhangxun057/kola-erbao-summer-journey/stargazers)

<p align="center">
  <img src="docs/assets/home-cover-mobile.webp" width="360" alt="Map home screen of Kola and Erbao's Summer Journey">
</p>

> A nine-day family trip redesigned as 27 children's missions that happen in the real world.

[Try the live demo](https://zhangxun057.github.io/kola-erbao-summer-journey/) · [27 missions](docs/27-LEVELS.zh-CN.md) · [Seven reusable interaction patterns](docs/SEVEN-FRAMEWORKS.zh-CN.md) · [Full retrospective in Chinese](docs/PROJECT-RETROSPECTIVE.zh-CN.md)

## What is this?

This is an open case study in family travel, playful learning and AI-assisted web development. Two children travel through five Chinese cities. Each day starts from an illustrated map and contains three missions tied to the places and situations they will actually encounter.

The goal is not to keep children looking at a screen. The web app introduces a story, gives a small observation goal, collects a photo or voice response and saves progress. The real game happens on trains, in museums, at a zoo, beside West Lake, in a ceramics studio, around a dinner table and between family members.

## The experience loop

1. **Before the day:** listen to a short story and receive a mission.
2. **During the trip:** observe, ask, speak, choose, photograph or help someone in the real world.
3. **After the day:** submit a small answer or memory and earn one travel fragment.
4. **Across the journey:** collect 27 fragments and turn the trip into a family story archive.

## What is included?

- An illustrated route-map home page covering nine travel days.
- A daily itinerary page with three stable mission slots.
- Twenty-seven mission concepts around life skills, manners, observation, family relationships and AI literacy.
- Seven reusable interaction patterns: image hotspots, sorting, timing, gesture creation, camera observation, voice expression and chapter-based treasure hunts.
- Representative mini-games, interview flows, media capture, audio storytelling and child-friendly ticket teaching.
- A long-form product retrospective covering product decisions, failures, deployment and reusable methods.

<p align="center">
  <img src="docs/assets/ticket-level.webp" width="360" alt="A representative train-ticket learning mission">
</p>

## Why it may be useful

This repository is both a working family prototype and a reference for people exploring:

- family travel products;
- museum and destination gamification;
- playful learning for children aged roughly 5–9;
- real-world missions assisted by lightweight mobile interfaces;
- rapid prototyping with AI Coding;
- turning one-off experiences into reusable interaction templates.

It is not yet a generic trip builder. The current public version keeps the original journey as a concrete case study. Extracting content into configurable data is part of the roadmap.

## Run locally

No build step or front-end dependency is required.

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/prototype/01-map-home/index-0811.html
```

Mobile portrait mode is recommended. Camera, microphone and some speech features normally require HTTPS or localhost.

## Current status

- The map, nine daily states, daily itinerary and 27 mission slots are integrated.
- Several missions are deeply customized; others still share common photo, audio or parent-confirmation templates.
- The public demo stores progress locally in the browser and does not connect to the family's production database.
- A fully configurable version and broader child usability testing remain future work.

## Privacy and third-party material

The public repository does not contain real children's uploads, family recordings, production credentials or the private database. Some missions contain non-official, non-commercial fan work inspired by *Don't Starve*. Third-party characters, trademarks, museum material and other referenced works remain the property of their respective rights holders. See [PUBLICATION-NOTES.md](docs/PUBLICATION-NOTES.md) and [NOTICE.md](NOTICE.md).

## Join the exploration

If you are working on family travel, playful learning, museum interaction or destination games, feel free to open an [Issue](https://github.com/zhangxun057/kola-erbao-summer-journey/issues). If this case study is useful, a **Star** helps other practitioners discover it on GitHub.

The original source code is released under the [MIT License](LICENSE). Original documentation and visual material use **CC BY-NC-SA 4.0** unless otherwise stated.
