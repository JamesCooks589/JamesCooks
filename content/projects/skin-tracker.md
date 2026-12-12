---
title: Skin Tracker
order: 3
category: Bots
status: live
featured: true
pitch: Reads my friends' Valorant store screenshots and times their wishlist skins.
summary: A Discord bot that reads my friends' Valorant store screenshots with OCR, logs the skins and tracks how long wishlist skins take to appear.
stack: ["Python", "discord.py", "SQLite", "RapidOCR", "Google Cloud"]
role: "Solo project, with help from Claude Code"
format: "Reads a screenshot in under a minute"
links:
  code: https://github.com/JamesCooks589/ValorantSkinTrackerBot
collaborators: []
cover: /media/skin-tracker.mp4
coverAlt: "A store screenshot posted in Discord. The bot reacts with eyes while it reads it, then a tick once it's saved."
---

## The idea

My friends and I post screenshots of our Valorant stores every day. This Discord bot tracks which skins each of us gets, with wishlists, so we can see how long a wanted skin took to show up. Nobody has to change their habits: they keep posting the screenshot, and the bot does the bookkeeping. It's been running non-stop since 2 November 2026, and by 12 December it had logged 130 stores and seen 359 different skins.

## How it works

1. **Post the store.** A friend drops their daily store screenshot in our channel, and the bot reacts with a tick once it's saved.
2. **Read the text.** Text recognition pulls every word off the image, and the bot pairs each price with the name just to its left.
3. **Match real skins.** Each name is fuzzy-matched against the skin list from valorant-api.com, a community-run project rather than an official Riot source, and only a row of exactly four counts as a store.
4. **Time the wait.** Adding a skin to your wishlist starts a clock, and when it finally turns up the bot posts how many days you waited.

## Hosting on zero budget

I wanted it free. Vercel was out straight away: a Discord bot needs a process that stays connected, and serverless functions are only allowed to run for so long. Railway had paused sign-ups after its October 2026 security breach. Oracle's Always Free ARM servers looked perfect, but my region was out of capacity for days, even with a script retrying every 90 seconds. So it landed on a Google Cloud e2-micro with 1 GB of RAM. EasyOCR, the library I started with, pulls in PyTorch and was too heavy for that, so I swapped to RapidOCR on ONNX Runtime and added 2 GB of swap.

## What I learned

OCR confidence scores mean less than I thought. A perfectly read name scored 0.67, and "RGX 11z" came back as "RGX 112". Matching against a known skin list is what made it reliable. My first price pattern also needed four digits, so every 875 VP skin was invisible until one of my test screenshots exposed it. And cost estimates aren't bills: Google's showed US$6.11 a month for a machine that's on its free tier.
