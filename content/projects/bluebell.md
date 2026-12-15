---
title: Bluebell Aesthetics
order: 5
category: Web
status: wip
featured: true
pitch: A website and booking system for my sister's new beauty business.
summary: My sister is opening a beauty business. She asked for a website, and I built the booking system behind it too.
stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Tailwind CSS", "Google Calendar API"]
role: "Solo project, with help from Claude Code"
links:
  live: https://bluebell-aesthetics.co.za
collaborators: []
---

## The idea

My sister is starting her own beauty business, Bluebell Aesthetics, and asked me to help with the website. Her plan for the rest was Booksy and a pile of other subscriptions.

What she needed was simple enough that paying for all of that every month felt like a waste. So I offered to build the admin side as well: treatments, opening hours, bookings, a diary and emails, all in one place. She brought the requirements, and I added a few extras I thought she'd like.

The site is already online, ahead of the salon opening in February 2027. The salon itself is still being built, so the photos come later.

## From request to calendar

1. **Request.** A client picks their treatments, a day and a time, and the slot is held while they wait for an answer.
2. **Approval.** My sister confirms or declines from her phone, and the client gets an email either way.
3. **Calendar.** A confirmed booking goes into Google Calendar, and moves or disappears if the booking does.
4. **Changes.** A link in the email lets the client move or cancel, with no account to create.

## A calendar that talks back

This is my favourite part, and probably the most technical. The sync with Google Calendar goes both ways.

If my sister blocks out an afternoon in her own calendar, those times disappear from the website. The app only asks Google when she's busy, never why, so a dentist appointment stays private.

Going the other way, every booking keeps the same event ID. If a sync fails and runs again, it updates that event instead of adding a second one.

The odd bit is that bookings go into her calendar marked as "free". If they counted as busy, a booking would block itself the moment a client tried to move it by 15 minutes.

## Two people, one slot

Two people can tap the same 10:00 slot at the same moment. Both see it as free, and both hit send.

So the database gets the final say. Postgres refuses any active booking that overlaps another, clean-up time included. One of the tests fires three requests at the same slot at once, and exactly one gets in.

## What I learned

- **Similar words cause real confusion.** A new booking request had both a Decline and a Cancel button, and even I had to stop and think. Now you can only decline a request, and only cancel a confirmed booking.
- **Small rules add up.** Ten minutes before and after each treatment sounded fine, until it meant 20 minutes between clients. Now the gaps overlap.
- **Keep the app near its database.** My first deploy put them far apart, and every query took 88 ms. Moving it cut that to about 10.

## What's next

Card payments through Yoco. Some of its API is public, but for card transactions I still need to email them for access. After that: client records, a waitlist for full days and a price list as a PDF.
