---
name: news-brief
description: "A private news reader that summarizes a topic from many outlets and shows which claims are confirmed, claimed or disputed."
tech: [Next.js, TypeScript, Postgres, Neon, Vercel, OpenRouter, GitHub Actions]
links: []
date: 2026-11-30
---

A news reader for my own use. I give it a topic with keywords. It collects articles from the RSS feeds of 11 outlets in the US, UK and India, and a model writes one summary of the topic: a bottom line, background, latest developments, the parties involved, and what to watch.

Each claim in the summary is marked Confirmed, Claimed, Disputed or Unknown and points to the articles it came from. A validator checks the model's output against the article text before the summary is saved. Every model call is logged, with its cost.

Scheduled GitHub Actions jobs fetch feeds three times a day and delete old articles. Sign-in is Google, limited to an email allowlist. Summary runs are capped at 20 a day. A separate eval command and dashboard compare models on saved fixtures.

The code is in a private repository, and the app is not public.
