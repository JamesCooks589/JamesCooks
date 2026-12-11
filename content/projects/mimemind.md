---
title: MimeMind
accent: Mind
order: 2
category: ML
status: wip
featured: true
pitch: Play charades against a webcam model I trained myself, in the browser.
summary: Charades against your webcam. A model I trained myself watches you move and guesses what you're acting out, live, in the browser.
stack: ["TensorFlow.js", "kNN", "1D CNN", "GRU"]
role: "Solo build: design, model and front end"
format: "3–10 prompts a match, about 30 seconds a round"
links:
  live: https://mimemind.jamescooks.dev
collaborators:
  - name: "[Friend A]"
    role: "Recorded training rounds"
  - name: "[Friend B]"
    role: "Recorded training rounds"
---

## The idea

Most pose demos hand you a pre-trained model. I wanted to write my own, so I kept the scope small: one category to start (sports), one player, live guessing. I chose TensorFlow.js over PyTorch so everything, training included, runs in the browser. [WHY YOU BUILT IT]

## How a round works

1. **Calibrate.** A quick check before each round, sitting (chest up) or standing.
2. **Act.** You get a sports prompt and about 30 seconds to act it out.
3. **Live guess.** The model guesses as you move, not just at the end.
4. **Score.** When it guesses right, you and the AI score together.

## The model, step by step

- **kNN.** The baseline. [RESULT]
- **1D CNN.** Movement over time, not single frames. [RESULT]
- **Personalised.** Tuned to the person playing. [RESULT]
- **GRU, for comparison.** A recurrent model to check the CNN against. [RESULT]

## Data from friends

Instead of borrowing a dataset, the game makes its own. In record mode, friends play rounds and confirm or correct the AI's guess, and each round becomes labelled training data. Sending it in is meant to take them no effort at all.

## What I learned

[LESSONS]

## What's next

More actions and categories beyond sports. [ANYTHING ELSE]
