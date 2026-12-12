---
title: Project Neo
order: 1
category: Tools
status: wip
featured: true
pitch: See how your API's endpoints fit together, as flows you can run.
summary: A desktop app for joining API requests into flows with branches, loops and checks. Think Postman Flows, but open source and running on your own machine.
stack: ["TypeScript", "Electron", "React", "React Flow", "Zod", "SQLite"]
role: "Solo project, with help from Claude Code"
format: "Desktop app, run from source for now"
links:
  code: https://github.com/JamesCooks589/project-neo
collaborators: []
cover: /media/project-neo.mp4
coverAlt: "Project Neo running a flow. Each step turns green, a loop repeats three times, and the run passes."
---

## The idea

When an AI agent builds your API, it turns into a black box very quickly. You look up and there are 50 new endpoints, and you don't always want to read every code change.

I want to be able to say: cool, now show me how you imagine these fitting together. A flow answers that. If the idea is to create a job, wait for it to finish, then fetch the result, you can see it on a board, run it and check.

Agents can't plug into it yet, so for now you build flows yourself. Postman Flows is the closest comparison, but mine is open source, and flows and run history are saved on your machine.

## How it works

1. **Save requests.** Each request is saved once with named inputs, such as a job ID, so any step can reuse it.
2. **Connect steps.** Request, condition, assert and repeat steps join up on a board through named outputs, such as true and false.
3. **Pass data.** A step points at the part of an earlier response it needs, so the new job's ID ends up in the next URL.
4. **Run it.** Steps run one at a time along one branch, and the app records what each one sent, received and decided.

Nothing is retried automatically. A 500 is a response your flow can check, while a timeout or dropped connection ends the run with an error.

## The build so far

- **The rules.** Before there was an app, I had a format for flows, the checks that catch broken ones, and a command-line runner to try them.
- **The board.** Next came the desktop app. At first you could only run a flow and watch it. Editing came after that.
- **Requests and keys.** You can write and try requests in the app, then switch environments without touching the flow.
- **Sharing flows.** Live now. Export a flow to a file and someone else can import it, without your secrets going along.

That took four weeks, from 14 November to 12 December 2026.

## Catching broken flows early

The interesting decision was refusing to run a flow that can't work. Before sending anything, the app checks that every step a value comes from is certain to have finished first, whichever branch the run takes. If you use a response from a branch that might be skipped, Run stays disabled until you fix it.

Loops are strict too. You can't draw an arrow back to an earlier step. A loop is its own box, with a maximum number of goes, so a job that never finishes can't keep a flow running forever.

It can't predict what an API will send back, though. A missing field only shows up during the run.

## Keeping secrets out of it

Flows and saved requests only hold the name of an API key, never its value. The values are stored separately for each environment, filled in when a request is sent, and hidden in the run history.

That makes sharing a flow safer, but whoever opens it still needs the keys. So I asked for a warning on import: it lists each missing secret, shows which request uses it, and tells you to ask whoever sent the file where to find it.

## What I learned

- A flaky test can be telling the truth. One kept failing on a slow build machine, and it turned out new connections on the board sometimes weren't being drawn at all.
- It can also be lying. Another test was typing into the form behind a dialog that hadn't closed yet.
- Drawing the boxes is the easy bit. Deciding what a flow is allowed to do needs its own rules.

## What's next

- MCP support, so AI agents can show you their flows directly.
- Crash recovery and clearer error messages.
- Installers, and a website where you can see what it does and download it.
