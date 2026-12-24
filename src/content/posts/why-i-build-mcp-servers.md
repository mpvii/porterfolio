---
title: Why I keep building MCP servers
date: 2026-12-10
summary: A growing family of small MCP servers connects my agents to my own data — golf, FPL, training and banking.
tags: [mcp, ai, python]
---

Most of my side projects lately have followed the same pattern: take some data I already care about, put a thin API around it, and expose it as an [MCP](https://modelcontextprotocol.io/) server so an agent can read it — or write to it, carefully.

## The collection so far

- **fpl-assistant** — squad, transfers and scouting over live Fantasy Premier League data.
- **england-golf-mcp** and **intelligent-golf-mcp** — WHS handicap, scores, competitions and tee times from my golf club accounts.
- **stack-system-mcp** — read-only access to my TheStack System speed-training stats.
- **liftoff-mcp** — read and write my Liftoff training routines, in kilograms.
- **monzo-mcp** — Monzo Developer API, with preview-then-confirm writes.

## What I've learned doing it

1. **Read-only is a great default.** Most tools only need to answer questions. When writing is needed, a dry-run preview followed by an explicit confirm keeps the blast radius tiny.
2. **Units are the easy bug.** Pounds vs kilograms, yards vs metres — put the unit in the tool description and in the output, never leave it implicit.
3. **Small tools beat big ones.** One server per service, one tool per job. It's easier to reason about, test and trust.
4. **Use it yourself or it's just demo code.** Every one of these started because I wanted an answer in a chat window instead of clicking through five pages.

I'll write up a deeper dive on one of them soon. The code for the public ones is on [GitHub](https://github.com/mpvii).
