---
name: Tailor
description: "A resume app with one Master Resume and a Derived Resume for each job, with exact PDF preview and an MCP connector for AI assistants."
tech: [Next.js, React, TypeScript, Typst, Postgres, Neon, Drizzle, Better Auth, MCP, Vercel]
links:
  - label: Live app
    url: https://resume-editor-opal.vercel.app
date: 2026-12-10
---

Tailor keeps one Master Resume with everything I have done, and makes a Derived Resume from it for each job. A Derived Resume records the company, role, posting link, job description and applied date. Each save is a version, so I can go back to an earlier one.

Entries in the Master can hold Stories, longer write-ups of the work behind a bullet. Typst runs in the browser, so the preview and the PDF come from the same code. Word export is also supported. Import fills an empty Master from a PDF or Word file using a model, with a monthly limit per person.

The MCP Connector lets my own assistant (Claude or ChatGPT) sign in with Google, read my resumes and export them. With write access, the assistant can suggest changes to a Derived Resume. These are AI Edits. Each one is marked on the page, and I accept or reject it before it counts. Export warns me while any are pending. The assistant can also update my Master, such as Stories, skills and certifications.

Sign-in is Google and invite-only. The code is in a private repository.
