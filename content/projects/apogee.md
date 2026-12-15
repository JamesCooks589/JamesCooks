---
title: Apogee
order: 1
category: Data
status: live
featured: true
pitch: Every active satellite right now, and one long zoom out to Webb.
summary: A 3D globe of about 17,000 satellites, each shown where it is right now. Keep zooming out and you pass the Moon and end up beside the Webb telescope.
stack: ["TypeScript", "React", "Three.js", "satellite.js", "Vite", "Vercel"]
role: "Solo project, with help from Claude Code"
format: "About 17,000 satellites, orbits updated four times a day"
links:
  live: https://apogee.jamescooks.dev
  code: https://github.com/JamesCooks589/apogee
collaborators: []
cover: /media/apogee.mp4
coverAlt: "The space station circling Earth among thousands of satellites. The view pulls back past the Moon, then closes in on the Webb telescope."
---

## The idea

I've always been really into space. If it wasn't for computer science, I'd probably have gone into astrophysics, so I've wanted to build something with NASA's data for a long time. It was also a good excuse to take a lot of complicated data and make it easy to understand.

Apogee is a globe with every active satellite on it, where each one is right now. Pick one and you see its orbit, its height and speed, and usually what it's for.

That last part came from spotting something called Chandra, very far from Earth, and having no idea what it was. (It's an X-ray telescope.)

An apogee is the point in an orbit farthest from Earth.

## How it works

1. **Collect.** Scheduled jobs download orbits from CelesTrak and spacecraft positions from NASA's JPL, and the site only ever reads my saved copy.
2. **Predict.** A background worker turns each orbit into a position and a speed, once for every minute on the clock.
3. **Draw.** The graphics card fills in the movement between those minutes, so 17,000 dots glide instead of jumping.
4. **Explore.** You can search, filter by purpose, speed up time, or jump up to 30 days either way.

## One zoom, 1.7 million km

Webb is about 1.7 million km away, and I wanted to get there in one move, with no cut to a second scene.

So everything sits in one scene at its real distance. You start above Earth, the satellites fade into a glow, the Moon's orbit comes into view, and you can keep going until you're 13 metres from the telescope.

Graphics cards aren't built for that. At Webb's distance their numbers are only good to about 100 metres, and the whole telescope is about 20 metres long. The fix is to work out positions relative to the camera first, with more precise numbers, and only then hand them over.

## What is Webb looking at?

Webb's schedule is public, so this sounded easy. It lists what the telescope will look at and when, but it doesn't say where any of it is in the sky.

The positions are in the proposals astronomers sent in to get time on Webb. A daily job opens those and matches them by name. Planets, moons and comets keep moving, so for those it asks JPL where they'll be, as seen from Webb.

In its first full test it found a position for every target on the schedule. The telescope on the page turns to face the current one.

## What I learned

- **No single source has the whole story.** CelesTrak has the orbits, Jonathan McDowell's catalogue says what satellites are for, and NASA's JPL knows where the Moon and Webb are.
- **Find what they share.** Every satellite has a catalogue number, so that joins the lists, not the name.
- **Visitors shouldn't notice the joins.** It all ends up in one panel, in plain words. If nobody knows something, it's left out, not guessed.

## What's next

First, what Hubble is looking at, and what's above you right now. Then close-up models of the space station, Hubble and Starlinks. After that, the big one: zooming out to the rest of the solar system, starting with Mars.
