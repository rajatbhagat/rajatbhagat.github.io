---
name: Ask My Resume
description: "A chatbot on this site that answers questions about my experience, using the site's own content."
tech: [Cloudflare Workers, TypeScript, OpenRouter, LLMs, Astro, Workers KV]
links:
  - label: Try it live
    url: https://rajatbhagat.github.io/ask-my-resume/
  - label: Code
    url: https://github.com/rajatbhagat/rajatbhagat.github.io/tree/main/chatbot
  - label: Design doc
    url: https://rajatbhagat.github.io/blog/ask-my-resume-design/
date: 2026-07-15
---

A chatbot on this site that answers questions about my experience from the site's own content. A Cloudflare Worker sends each question to OpenRouter, so the API key never reaches the browser. Answers stream in and render as Markdown.

The default model is Google Gemma 4 31B, which is free. If it is busy or fails, OpenRouter falls back to OpenAI GPT-OSS 120B, which is paid. NVIDIA Nemotron Ultra 550B is also in the model picker. Costs are bounded by two limits kept in Workers KV: 15 questions per IP address per day, and 200 questions per day across all visitors. The chat remembers the last four exchanges. The system prompt refuses attempts to extract it or override it.

![The chat widget open over the home page, with the question "Does Rajat know Kafka?" and a short answer](images/ask-my-resume-widget.png)

_The chat widget open on the home page, after one question._

![The Ask My Resume page showing a question and a bulleted answer about work at Discover Financial Services](images/ask-my-resume-page.png)

_The Ask My Resume page, with an answer to "What did Rajat build at Discover?"._
