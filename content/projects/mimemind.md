---
title: MimeMind
accent: Mind
order: 2
category: ML
status: wip
featured: true
pitch: Webcam charades against an AI that learns from recorded examples.
summary: Act out a sport and my guesser tries to name it live. It compares your movement with clips I recorded myself, all in your browser.
stack: ["TypeScript", "React", "MediaPipe Pose", "kNN + DTW", "Web Workers"]
role: "Solo project, with help from Claude Code"
format: "3–10 prompts a match, 15–30 seconds a round"
links:
  live: https://mimemind.jamescooks.dev
  code: https://github.com/JamesCooks589/MimeMind
collaborators: []
cover: /media/mimemind.mp4
coverAlt: "James shadow-boxing at his webcam. MimeMind draws a green skeleton over him and guesses boxing."
---

## The idea

In 99% of my projects, the only input is clicks and a keyboard. I wanted to make something that used my camera instead, and charades was one of the first ideas that came to mind.

Two people given the same charades prompt will act it out differently, and I wanted to see if an AI could still get it. So the game shows you the name of a sport and never tells you how to act it.

I kept the scope small: one category, 15 sports, one player. A pre-trained model, Google's MediaPipe Pose, finds your joints. Working out what those joints are doing is the project's own part, and it runs on examples I recorded myself.

## How a round works

1. **Get in frame.** Before a match, sitting or standing, the game waits until it can see your head, shoulders and hands.
2. **Act.** You get a sport and 15, 20 or 30 seconds to act it out.
3. **Live guess.** The game checks your last two seconds of movement up to five times a second, and guesses as you go.
4. **Score.** You're on the same team, so a right guess earns you points, with a bonus for speed.

## The model, step by step

- **Pose tracking.** MediaPipe turns each webcam frame into 33 body points. I didn't train this part.
- **My recordings.** 170 short clips: 10 per sport, plus 20 of me doing nothing in particular.
- **kNN + DTW.** Finds the clips closest to your movement, even at a different speed. It got 88.8% of 526 test windows right across 16 classes, but every clip was of me.
- **Teach me mode.** Live now. Your own takes join the guesser in your browser. One new player went from 1 in 3 to 3 in 3: encouraging, but tiny.

Next come a 1D CNN, a personalised version of it, and a GRU for comparison. None is built yet, so there are no results.

## From webcam to numbers

The same punch looks different if you sit closer or your webcam runs slower. Mine drops from 30 to 15 frames a second in the evening, because dim light needs longer exposures.

So every two-second window is rebuilt at a steady 30 frames a second. Then it's centred between your shoulders and measured in shoulder widths, so distance and body size matter less. Joints the camera can't see are marked as missing, not guessed.

There's a mirrored copy of every example too, so my right-handed tennis serve can match a left-handed one.

## The 170 fps webcam

The first live version claimed my webcam was running at 170 fps. It can only do 30. The loop was following my monitor's refresh rate, so it processed the same frame about five times. Left alone, it would have filled my recordings with duplicates. Now it waits for a new camera frame.

Guessing had a speed problem too. One guess means about 1,050 comparisons and took 40 ms. The culprit was JavaScript's `Math.hypot`. Swapping it for a plain square root cut that to about 12 ms, measured in Node on my PC. Guesses also run on a background thread, away from the camera feed.

## Data from friends

Instead of borrowing a dataset, the game makes its own. The prompt is already the label, so there are no questions after a round. If it guesses right, it keeps the three seconds before the guess. If time runs out, it keeps the last three but doesn't learn from them until I've checked them.

Friends can also use Teach me mode: three takes of every sport, about seven minutes.

Video never leaves the browser. If you agree to share, your joint positions are uploaded with the prompt, the result, basic recording details and a random browser ID. Shared clips don't improve the game for everyone yet. I still need to review and add them.

## What I learned

- **Testing on yourself flatters you.** I scored 88.8% on my own clips. The first new player got 6 out of 9 rounds.
- **People don't mime alike.** Their skiing looked nothing like mine, and their normal golf swing read as archery until they exaggerated it.
- **Measure before tuning.** The game often had the right hunch but waited too long to say it. Checking its confidence against real results let me lower the bar safely.

## What's next

Add friends' clips to the shared examples, then test on people the guesser has never seen. After that, train the 1D CNN in the browser with TensorFlow.js and see if it beats the baseline. More sports come later.
