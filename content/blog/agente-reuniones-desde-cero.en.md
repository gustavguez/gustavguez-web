---
title: "I built an agent that turns your meetings into tasks, a daily plan and a calendar (no frameworks)"
description: "An AI agent from scratch in Python, no frameworks: an LLM, six tools and a loop that turn meeting notes into tasks, a daily plan and an .ics for your calendar."
date: 2026-12-16
tag: AI
slug: meeting-tasks-agent-from-scratch
readingTime: 18 min
---

## What we're going to build

How many times have you walked out of a meeting with a list of "we need to..." scribbled in a hurry, and a week later nobody remembered half of it? This agent exists for that.

You hand it the messy notes from a meeting and in seconds it gives you three things back: the tasks with priority, due date and estimate; your plan for the day based on the hours you have; and an `.ics` file you can open in Google Calendar, Apple Calendar or Outlook. It's about 450 lines of Python, no frameworks and nothing to install.

These are the input notes, written the way people really write in a meeting: in a rush, with no capital letters and too many question marks.

<div class="code-title">notes/meeting.md</div>

```text
web launch meeting - thursday
- Ana says the homepage copy still isn't approved, we need to send it to the client ASAP (before friday)
- contact form breaks on mobile?? martín saw it on iphone. check
- still missing the SSL certificate for the new domain, can't go live without it
- idea: launch newsletter. not urgent
- deploy to production next wednesday if all ok
- me: hosting budget for the year, finance asked for it by end of month
```

And this is what the agent does when you ask for everything at once:

<div class="code-title">terminal</div>

```console
You: Read meeting.md, create the tasks, plan my day with 4 hours and send anything with a date to my calendar.

  → read_notes(filename="meeting.md")
  → add_tasks(tasks=[6 tasks with priority, due date and hours])
  → plan_day(available_hours=4)
  → export_calendar(filename="tasks.ics")

Agent: I created 6 tasks. For today (3.5 h):
  1. Send the homepage copy to the client (0.5 h, due tomorrow)
  2. Check the contact form on iPhone (2 h)
  3. Install the SSL certificate for the new domain (1 h)
Left for later: deploy, hosting budget and newsletter.
I exported 5 dated tasks to tasks.ics.
```

After that you can talk to it like an assistant: "what's overdue?", "the SSL task is blocked, the provider isn't answering" or "write today's standup". The interesting part is that none of those has a tool of its own: the agent handles them by combining the six it has.

What I want with this post is to take the "magic" apart. An agent isn't a framework or a library: it's **a language model, some tools and a loop**. We'll go in order: first the theory with diagrams, then the code step by step, and finally what it really does, including where it gets things wrong.

We only use the Python standard library (`json`, `urllib`) and an LLM's messages API. There's nothing to install with `pip`.

## Theory 1: what an agent is (and isn't)

An agent is a program where **the language model decides what to do next**, uses tools to act on the world and repeats until it reaches the goal. What sets it apart from other ways of using an LLM isn't the model, but who controls the flow.

<figure class="fig">
  <svg viewBox="0 0 760 244" role="img" aria-label="In an agent, the model decides the next step" font-size="13"><defs><marker id="aut-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--rail)"></path></marker></defs><text x="24" y="34" font-size="15" font-weight="600" style="fill:var(--fg)">In an agent, the model decides the next step</text><g><rect x="24" y="64" width="216" height="100" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="40" y="92" font-size="15" font-weight="600" style="fill:var(--fg)">Chatbot</text><text x="40" y="118" font-size="11.5" style="fill:var(--fg)">One question, one answer.</text><text x="40" y="134" font-size="11.5" style="fill:var(--fg)">Takes no actions.</text><text x="40" y="150" font-size="11.5" style="fill:var(--muted)">Who decides: nobody.</text></g><g><rect x="264" y="64" width="216" height="100" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="280" y="92" font-size="15" font-weight="600" style="fill:var(--fg)">Workflow</text><text x="280" y="118" font-size="11.5" style="fill:var(--fg)">Fixed steps you write.</text><text x="280" y="134" font-size="11.5" style="fill:var(--fg)">The LLM fills the gaps.</text><text x="280" y="150" font-size="11.5" style="fill:var(--muted)">Who decides: your code.</text></g><g><rect x="504" y="64" width="216" height="100" rx="8" fill-opacity="0.12" stroke-width="2" style="fill:var(--accent);stroke:var(--accent)"></rect><text x="520" y="92" font-size="15" font-weight="600" style="fill:var(--fg)">Agent</text><text x="520" y="118" font-size="11.5" style="fill:var(--fg)">The LLM picks tools</text><text x="520" y="134" font-size="11.5" style="fill:var(--fg)">and repeats until done.</text><text x="520" y="150" font-size="11.5" style="fill:var(--muted)">Who decides: the model.</text></g><g><line x1="24" y1="196" x2="720" y2="196" stroke-width="1.25" marker-end="url(#aut-arrow)" style="stroke:var(--rail)"></line><text x="24" y="220" font-size="11.5" style="fill:var(--muted)">less autonomy</text><text x="720" y="220" text-anchor="end" font-size="11.5" style="fill:var(--muted)">more autonomy</text></g></svg>
  <figcaption>Figure 1. Chatbot, workflow and agent: who decides the next step.</figcaption>
</figure>

From left to right, control moves from your code to the model. None of them is better in the abstract: a workflow is more predictable and cheaper, an agent is more flexible.

However sophisticated it looks, every agent comes down to four pieces:

<div class="table-wrap">

| Piece | What it is | In our agent |
| --- | --- | --- |
| Model | The LLM that reasons and decides | One HTTP call to the messages API |
| Tools | Functions the model can ask for | `read_notes`, `add_tasks`, `search_tasks`, `update_task`, `plan_day`, `export_calendar` |
| Loop | The code that runs what was asked and asks again | A `for` with a step limit |
| State | What the agent remembers | The message history and a `tasks.json` file |

</div>

**When an agent makes sense:** when you don't know the steps in advance. "Read these notes and plan my day" might take 3 tasks or 15, and the agent decides how many calls to make and in what order. If the flow is always the same, a workflow is enough.

## Theory 2: the agent loop

The heart of any agent is a three-beat loop: **think, act, observe**. In the literature it's known as *ReAct* (Reasoning + Acting), from the 2022 paper by Yao et al.

<figure class="fig">
  <svg viewBox="0 0 760 300" role="img" aria-label="The agent repeats: think, act and observe until done" font-size="13"><defs><marker id="react-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--rail)"></path></marker></defs><text x="24" y="34" font-size="15" font-weight="600" style="fill:var(--fg)">The agent repeats: think, act and observe until done</text><g fill="none" stroke-width="1.25" style="stroke:var(--rail)"><path d="M172 110H212" marker-end="url(#react-arrow)"></path><path d="M360 110H400" marker-end="url(#react-arrow)"></path><path d="M528 110H568" marker-end="url(#react-arrow)"></path><path d="M464 150V216" marker-end="url(#react-arrow)"></path><path d="M408 240H368" marker-end="url(#react-arrow)"></path><path d="M286 216V134" marker-end="url(#react-arrow)"></path></g><g><rect x="24" y="86" width="148" height="48" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="98" y="114" text-anchor="middle" style="fill:var(--fg)">You ask for something</text></g><g><rect x="212" y="86" width="148" height="48" rx="8" fill-opacity="0.12" stroke-width="2" style="fill:var(--accent);stroke:var(--accent)"></rect><text x="286" y="114" text-anchor="middle" font-weight="600" style="fill:var(--fg)">The LLM thinks</text></g><g><polygon points="400,110 464,70 528,110 464,150" fill="none" stroke-width="1.25" style="stroke:var(--rail)"></polygon><text x="464" y="114" text-anchor="middle" style="fill:var(--fg)">Tool?</text></g><g><rect x="568" y="86" width="148" height="48" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="642" y="114" text-anchor="middle" style="fill:var(--fg)">Final answer</text></g><g><rect x="408" y="216" width="164" height="48" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="490" y="244" text-anchor="middle" style="fill:var(--fg)">Run the tool</text></g><g><rect x="204" y="216" width="164" height="48" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="286" y="244" text-anchor="middle" style="fill:var(--fg)">Save the result</text></g><text x="474" y="192" font-size="11.5" style="fill:var(--muted)">yes: act</text><text x="548" y="100" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">no</text><text x="276" y="192" text-anchor="end" font-size="11.5" style="fill:var(--muted)">observe and repeat</text><text x="490" y="284" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">your code runs it, not the model</text></svg>
  <figcaption>Figure 2. The ReAct loop: think, act, observe.</figcaption>
</figure>

On every turn the model gets everything that has happened so far and decides one of two things: ask for a tool or give the final answer. If it asks for a tool, your code runs it, adds the result to the history and asks again.

If you keep three ideas from this diagram, make them these:

1. **The model runs nothing.** It only produces structured text that says "I want to call this function with these arguments". Your code is what runs it, and that's why you control what can be done.
2. **Errors are observations too.** If a tool fails, we don't stop the program: we hand the error back to the model as text and it usually corrects itself on the next turn.
3. **The loop needs a brake.** A step limit keeps the agent from spinning forever if it gets confused.

## Theory 3: how the model "uses" tools

The model knows your tools only through their **description**: a name, a text that explains what it's for and a JSON Schema with the parameters. With that it decides when and how to ask for them. This mechanism is called *tool calling* or *function calling*.

<figure class="fig">
  <svg viewBox="0 0 760 436" role="img" aria-label="The model asks for the tool; your code runs it" font-size="13"><defs><marker id="seq-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--rail)"></path></marker><marker id="seq-arrow-hot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--accent)"></path></marker></defs><text x="24" y="32" font-size="15" font-weight="600" style="fill:var(--fg)">The model asks for the tool; your code runs it</text><g><g><rect x="20" y="56" width="200" height="44" rx="8" fill="none" stroke-width="1.25" style="stroke:var(--rail)"></rect><line x1="120" y1="100" x2="120" y2="412" stroke-width="1.25" stroke-dasharray="4 4" style="stroke:var(--line)"></line></g><text x="120" y="83" text-anchor="middle" font-weight="600" style="fill:var(--fg)">Python function</text></g><g><g><rect x="280" y="56" width="200" height="44" rx="8" fill="none" stroke-width="1.25" style="stroke:var(--rail)"></rect><line x1="380" y1="100" x2="380" y2="412" stroke-width="1.25" stroke-dasharray="4 4" style="stroke:var(--line)"></line></g><text x="380" y="83" text-anchor="middle" font-weight="600" style="fill:var(--fg)">Your code (the loop)</text></g><g><g><rect x="540" y="56" width="200" height="44" rx="8" fill="none" stroke-width="1.25" style="stroke:var(--rail)"></rect><line x1="640" y1="100" x2="640" y2="412" stroke-width="1.25" stroke-dasharray="4 4" style="stroke:var(--line)"></line></g><text x="640" y="83" text-anchor="middle" font-weight="600" style="fill:var(--fg)">LLM API</text></g><g><line x1="380" y1="140" x2="640" y2="140" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line><line x1="640" y1="190" x2="380" y2="190" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line><line x1="380" y1="240" x2="120" y2="240" stroke-width="2" marker-end="url(#seq-arrow-hot)" style="stroke:var(--accent)"></line><line x1="120" y1="290" x2="380" y2="290" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line><line x1="380" y1="340" x2="640" y2="340" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line><line x1="640" y1="390" x2="380" y2="390" stroke-width="1.25" marker-end="url(#seq-arrow)" style="stroke:var(--rail)"></line></g><text x="510" y="130" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">1. messages + tools</text><text x="510" y="180" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">2. tool_use: add_tasks([...])</text><text x="250" y="230" text-anchor="middle" font-size="11.5" font-weight="600" style="fill:var(--fg)">3. runs add_tasks([...])</text><text x="250" y="280" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">4. result: 6 tasks created</text><text x="510" y="330" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">5. tool_result + history</text><text x="510" y="380" text-anchor="middle" font-size="11.5" style="fill:var(--fg)">6. final text (end_turn)</text></svg>
  <figcaption>Figure 3. One round of tool calling: 6 messages, 3 actors.</figcaption>
</figure>

This is what the description of `add_tasks` looks like. It's all the model knows about it. Notice that it takes a **list** of tasks: that way the model creates everything it pulled from the notes in a single call.

```json
{
  "name": "add_tasks",
  "description": "Creates one or more tasks at once. Each title starts with a verb and is actionable. Convert relative dates ('by Friday') to YYYY-MM-DD using today's date.",
  "input_schema": {
    "type": "object",
    "properties": {
      "tasks": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "title":    {"type": "string", "description": "Starts with a verb"},
            "project":  {"type": "string"},
            "priority": {"type": "string", "enum": ["high", "medium", "low"]},
            "due":      {"type": "string", "description": "YYYY-MM-DD"},
            "hours":    {"type": "number", "description": "Estimate in hours"}
          },
          "required": ["title"]
        }
      }
    },
    "required": ["tasks"]
  }
}
```

And this is how the model's request arrives (step 2 in the diagram). Look at the `id`: we use it to pair the result with the request. The descriptions are in English, and the model writes the titles in the language of the notes.

```json
{
  "stop_reason": "tool_use",
  "content": [
    {"type": "text", "text": "I found 6 action items in the notes, adding them."},
    {"type": "tool_use", "id": "toolu_01A...", "name": "add_tasks",
     "input": {"tasks": [
       {"title": "Send the homepage copy to the client", "priority": "high", "due": "2026-12-08", "hours": 0.5},
       {"title": "Check the contact form on iPhone", "priority": "high", "hours": 2}
     ]}}
  ]
}
```

The model understood "before friday" and turned it into a date because we gave it today's date in the instructions. Without that, it would make one up.

**The description is the tool's "prompt".** If it's vague, the model misuses it. This surprises people the first time: a good part of the work of making an agent reliable is writing these descriptions, not the code.

## Theory 4: state, memory and limits

The model remembers nothing between calls: every API request is independent. What looks like "memory" is that **we send it the whole history on every turn**. That has consequences for cost and design.

<div class="table-wrap">

| Kind of memory | Where it lives | How long it lasts | In our agent |
| --- | --- | --- | --- |
| Short term | The `messages` list we send on every call | While the program runs | Conversation, tool requests and results |
| Long term | Outside the model: file, database, API | Forever | `tasks.json` |
| Instructions | The *system prompt* | Rebuilt on every call | Rules ("never invent ids") and today's date |

</div>

There are three limits worth keeping in mind from the start, before you write a single line:

- **The history grows on every turn.** Each call resends everything, so input tokens go up with the conversation. Long-running agents summarize or trim the history.
- **The model can hallucinate arguments.** For example, a task id that doesn't exist. The defense is twofold: clear instructions ("search before you change") and tools that validate and return errors that explain what went wrong.
- **Actions with real effects need control.** Creating a task is harmless; deleting a project or sending an email isn't. For those, the sane thing is to ask a human to confirm before running them.

## Designing the task agent

Before opening the editor you need to decide three things: the domain, the tools and where the data is stored. To pick the tools I used a simple rule: **each one has to solve something you do by hand today and can't be bothered to do**.

**Domain.** Tasks with a title, project, priority (`high`, `medium`, `low`), due date, estimate in hours, note and status: `todo`, `doing`, `blocked` or `done`.

**Tools.** Six, and each one does a single thing:

<div class="table-wrap">

| Tool | What it saves you | Parameters |
| --- | --- | --- |
| `read_notes` | Copying by hand what was said in the meeting | `filename` (only inside `notes/`) |
| `add_tasks` | Entering tasks one by one | List of tasks with `title`, `project`, `priority`, `due`, `hours` |
| `search_tasks` | Going through lists to find what's overdue | `text`, `project`, `status`, `overdue_only` (all optional) |
| `update_task` | Moving cards and noting why something got stuck | `id` + whatever changes: `status`, `priority`, `due`, `note` |
| `plan_day` | Deciding every morning where to start | `available_hours` |
| `export_calendar` | Getting dates into your calendar | `filename` ending in `.ics` |

</div>

There's an important design decision in `plan_day`: **we don't leave it to the model**. Sorting by date and priority and adding up hours is deterministic logic, and code does it better and cheaper. The model decides *when* to plan; Python does the math. That split between judgment (LLM) and calculation (code) is one of the most useful ideas for designing agents.

**Persistence.** A `tasks.json` file. It's the simplest thing that works, and you can open it to see what the agent did.

<figure class="fig">
  <svg viewBox="0 0 760 300" role="img" aria-label="Three Python files and a JSON: the whole agent" font-size="13"><defs><marker id="arq-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--rail)"></path></marker></defs><text x="24" y="32" font-size="15" font-weight="600" style="fill:var(--fg)">Three Python files and a JSON: the whole agent</text><g fill="none" stroke-width="1.25" style="stroke:var(--rail)"><path d="M204 100H258" marker-end="url(#arq-arrow)"></path><path d="M502 100H554" marker-start="url(#arq-arrow)" marker-end="url(#arq-arrow)"></path><path d="M380 140V194" marker-end="url(#arq-arrow)"></path><path d="M502 236H554" marker-start="url(#arq-arrow)" marker-end="url(#arq-arrow)"></path></g><g><rect x="24" y="60" width="180" height="80" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="40" y="86" font-size="14" font-weight="600" style="fill:var(--fg)">Terminal</text><text x="40" y="108" font-size="11.5" style="fill:var(--fg)">main(): input() and print()</text><text x="40" y="124" font-size="11.5" style="fill:var(--muted)">You type here</text></g><g><rect x="260" y="60" width="240" height="80" rx="8" fill-opacity="0.12" stroke-width="2" style="fill:var(--accent);stroke:var(--accent)"></rect><text x="276" y="86" font-size="14" font-weight="600" style="fill:var(--fg)">agent.py</text><text x="276" y="108" font-size="11.5" style="fill:var(--fg)">run_agent(): the loop</text><text x="276" y="124" font-size="11.5" style="fill:var(--fg)">providers.py: Anthropic or OpenAI</text></g><g><rect x="556" y="60" width="180" height="80" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="572" y="86" font-size="14" font-weight="600" style="fill:var(--fg)">LLM API</text><text x="572" y="108" font-size="11.5" style="fill:var(--fg)">Decides: text or tool_use</text><text x="572" y="124" font-size="11.5" style="fill:var(--muted)">Runs nothing</text></g><g><rect x="260" y="196" width="240" height="80" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="276" y="222" font-size="14" font-weight="600" style="fill:var(--fg)">tools.py</text><text x="276" y="244" font-size="11.5" style="fill:var(--fg)">6 plain Python functions</text><text x="276" y="260" font-size="11.5" style="fill:var(--fg)">+ their JSON Schema description</text></g><g><rect x="556" y="196" width="180" height="80" rx="8" fill="none" fill-opacity="1" stroke-width="1.25" style="stroke:var(--rail)"></rect><text x="572" y="222" font-size="14" font-weight="600" style="fill:var(--fg)">Local files</text><text x="572" y="244" font-size="11.5" style="fill:var(--fg)">tasks.json, notes/, .ics</text><text x="572" y="260" font-size="11.5" style="fill:var(--muted)">Long-term memory</text></g><text x="231" y="90" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">text</text><text x="528" y="90" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">HTTP</text><text x="392" y="172" font-size="11.5" style="fill:var(--muted)">runs the requested function</text><text x="528" y="226" text-anchor="middle" font-size="11.5" style="fill:var(--muted)">JSON</text></svg>
  <figcaption>Figure 4. The agent's architecture, in 5 pieces.</figcaption>
</figure>

The only file that "knows" which API it talks to is `providers.py`. The tools are ordinary functions you could use without any agent, which makes them easy to test on their own.

## The code, step by step

The whole agent is three files: `tools.py` (257 lines, half of them descriptions), `providers.py` (116 lines, the Anthropic and OpenAI adapters) and `agent.py` (80 lines). All you need is Python 3.10 or newer and an Anthropic or OpenAI API key. There's nothing to install.

```text
meeting-tasks-agent/
├── tools.py          # 6 functions + their JSON Schema
├── providers.py      # adapters: Anthropic and OpenAI
├── agent.py          # instructions + loop + terminal
├── test_offline.py   # test with both providers, no API key
└── notes/
    └── meeting.md    # sample notes
```

### Step 1: tools are plain functions

No decorators or special classes: good old functions. Each tool does its job and returns text. Notice two things: errors **don't raise exceptions**, they return a message the model can understand and fix; and `read_notes` **doesn't trust the model**, so it only reads inside `notes/`.

<div class="code-title">tools.py</div>

```python
NOTES_DIR = Path("notes")

def read_notes(filename):
    folder = NOTES_DIR.resolve()
    path = (NOTES_DIR / filename).resolve()
    if folder not in path.parents:  # no ../../etc/passwd
        return "Error: I can only read files inside the notes/ folder."
    if not path.is_file():
        available = sorted(p.name for p in NOTES_DIR.glob("*") if p.is_file())
        return f"Error: '{filename}' does not exist. Available files: {available}"
    return path.read_text(encoding="utf-8")[:20_000]
```

`plan_day` is pure logic: it sorts by due date and priority and fills the available hours.

<div class="code-title">tools.py</div>

```python
def plan_day(available_hours):
    pending = [t for t in _load()["tasks"] if t["status"] in ("todo", "doing")]
    # Earliest due date first; no date last; same date, higher priority first.
    pending.sort(key=lambda t: (t["due"] is None, t["due"] or "",
                                PRIORITIES.index(t["priority"])))
    plan, left_out, used = [], [], 0
    for t in pending:
        if used + t["hours"] <= available_hours:
            plan.append({k: t[k] for k in ("id", "title", "priority", "due", "hours")})
            used += t["hours"]
        else:
            left_out.append(t["title"])
    return _json({"plan": plan, "hours_used": used, "left_out": left_out})
```

`export_calendar` writes an `.ics` by hand. It's plain text in a standard format, so no library is needed:

<div class="code-title">tools.py</div>

```python
lines += [
    "BEGIN:VEVENT",
    f"UID:task-{t['id']}@task-agent",
    f"DTSTAMP:{now}",
    f"DTSTART;VALUE=DATE:{day:%Y%m%d}",
    f"DTEND;VALUE=DATE:{day + timedelta(days=1):%Y%m%d}",
    f"SUMMARY:[{t['priority']}] {t['title']} ({t['project']})",
    "END:VEVENT",
]
```

### Step 2: describe them for the model

Each function comes with its JSON Schema description, like the one for `add_tasks` in the theory section. The descriptions also give usage instructions: "use it to find ids before updating", "if you mark it blocked, explain in the note what is blocking it". A dictionary maps name → function:

<div class="code-title">tools.py</div>

```python
FUNCTIONS = {
    "read_notes": read_notes,
    "add_tasks": add_tasks,
    "search_tasks": search_tasks,
    "update_task": update_task,
    "plan_day": plan_day,
    "export_calendar": export_calendar,
}
```

### Step 3: talking to the model (Anthropic or OpenAI)

No SDK: `urllib` from the standard library and a POST. The agent works with Anthropic or OpenAI, and this is where an important design idea shows up: **the loop doesn't know which API it's talking to**. It speaks a neutral language, where a "turn" is the model's text plus a list of tool requests (`id`, `name`, `input`). Each provider is a small adapter that translates between that language and its API.

Both APIs ask for the same things in a different format:

| | Anthropic (Messages API) | OpenAI (Responses API) |
| --- | --- | --- |
| Endpoint | `POST /v1/messages` | `POST /v1/responses` |
| Instructions | `system` | `instructions` |
| Tool schema | `input_schema` | `parameters` |
| Tool request | `tool_use` block with `id` | `function_call` item with `call_id` and arguments as a JSON string |
| Result | `tool_result` block with `tool_use_id` | `function_call_output` item with `call_id` |
| Tokens | `usage.input_tokens` / `output_tokens` | `usage.input_tokens` / `output_tokens` |

With OpenAI we use the Responses API rather than Chat Completions, because recent OpenAI models only call tools through it.

This is the OpenAI adapter. The Anthropic one has the same shape: `add_user_message`, `call` and `add_tool_results`.

<div class="code-title">providers.py</div>

```python
class OpenAIProvider:
    """OpenAI Responses API: POST /v1/responses (needed for tool calling on recent models)."""
    name = "openai"
    key_env = "OPENAI_API_KEY"
    default_model = "gpt-6.2-sol"

    def __init__(self, model, tools, post=http_post):
        self.model, self.post = model, post
        # Same tools, different wrapper: OpenAI calls the JSON Schema "parameters".
        self.tools = [{"type": "function", "name": t["name"], "description": t["description"],
                       "parameters": t["input_schema"], "strict": False} for t in tools]

    def call(self, history, system):
        response = self.post(
            "https://api.openai.com/v1/responses",
            {"authorization": f"Bearer {os.environ.get(self.key_env, '')}"},
            {"model": self.model, "instructions": system, "tools": self.tools, "input": history},
        )
        history.extend(response["output"])  # every output item goes back as input next turn
        text, calls = [], []
        for item in response["output"]:
            if item["type"] == "message":
                text += [p["text"] for p in item["content"] if p["type"] == "output_text"]
            elif item["type"] == "function_call":
                calls.append({"id": item["call_id"], "name": item["name"],
                              "input": json.loads(item["arguments"] or "{}")})
        usage = response.get("usage", {})
        return {"text": "".join(text), "tool_calls": calls,
                "input_tokens": usage.get("input_tokens", 0),
                "output_tokens": usage.get("output_tokens", 0)}

    def add_tool_results(self, history, results):
        history.extend({"type": "function_call_output", "call_id": call_id, "output": output}
                       for call_id, output in results)
```

The provider is picked automatically: whichever has its API key set, or the one you name with `PROVIDER=openai`. `MODEL` changes the model without touching the code.

The system instructions are short and concrete, and each rule answers a failure we want to avoid. Today's date is key: without it the model can't turn "friday" into a date. The last rule makes the agent reply in the language of whoever writes to it.

<div class="code-title">agent.py</div>

```python
def system_prompt():
    today = date.today()
    return f"""You are a productivity assistant that manages tasks. Today is {today:%A} {today.isoformat()}.
Rules:
- Always use the tools to read or change tasks: never invent ids, dates or statuses.
- To change a task, search for it first to get its id.
- When extracting tasks from notes: only concrete actions, titles starting with a verb,
  an owner if one is mentioned, and relative dates converted to YYYY-MM-DD.
- Reply in the user's language, briefly, using a list when you show tasks."""
```

### Step 4: the loop (the heart of the agent)

This is a direct translation of the ReAct diagram, and it's the same for both providers. On every turn: we ask the model for a turn; if it asked for tools, we run them and send back the results paired by `id`.

<div class="code-title">agent.py</div>

```python
MAX_STEPS = 15  # safety brake: the loop never spins forever

def execute(name, arguments):
    function = FUNCTIONS.get(name)
    if function is None:
        return f"Error: tool '{name}' does not exist."
    try:
        return function(**arguments)
    except Exception as e:  # the error goes back to the model as an observation
        return f"Error running {name}: {e}"

def run_agent(provider, history):
    for _ in range(MAX_STEPS):
        turn = provider.call(history, system_prompt())               # think
        tokens["input"] += turn["input_tokens"]
        tokens["output"] += turn["output_tokens"]

        if not turn["tool_calls"]:                                    # done
            return turn["text"]

        results = []
        for call in turn["tool_calls"]:                               # act
            print(f"  → {call['name']}({json.dumps(call['input'], ensure_ascii=False)})")
            results.append((call["id"], execute(call["name"], call["input"])))
        provider.add_tool_results(history, results)                   # observe

    return "I stopped: hit the step limit before finishing."
```

Two details that often confuse people:

- Each API keeps the history its own way. With Anthropic, tool results go in a message with `role: "user"`; with OpenAI, as `function_call_output` items. That's why the adapter builds the history and the loop never touches it.
- `run_agent` takes the provider as a parameter. That lets us test it with fake responses (step 6).

### Step 5: a terminal to chat

<div class="code-title">agent.py</div>

```python
def main():
    provider = pick_provider(TOOLS)
    print(f"Task agent ({provider.name} · {provider.model}). Type 'exit' to quit.")
    history = []  # short-term memory: the whole conversation, in the provider's format
    while True:
        text = input("\nYou: ").strip()
        if text.lower() in ("exit", "quit", "salir"):
            break
        provider.add_user_message(history, text)
        print(f"\nAgent: {run_agent(provider, history)}")
        print(f"  (tokens so far: {tokens['input']} input / {tokens['output']} output)")
```

### Step 6: test the loop without spending tokens

Each adapter takes the function that does the POST, so the test passes it a fake one that returns scripted responses **in each API's real format**. That way we check the loop, the tools and both adapters without spending tokens. The script is the case from the intro, and it runs against both providers. The sample notes in the repo are in Spanish, so the task titles in the test are too:

<div class="code-title">test_offline.py</div>

```python
TURNS = [
    [("read_notes", {"filename": "meeting.md"})],
    [("add_tasks", {"tasks": TASKS})],
    [("plan_day", {"available_hours": 4}), ("export_calendar", {"filename": "tasks_test.ics"})],
    [],  # final answer
]

def scripted_post(make_response, requests):
    script = [make_response(n, calls) for n, calls in enumerate(TURNS)]
    def post(url, headers, body):
        requests.append((url, body))
        return script.pop(0)
    return post

# The same scenario, in each API's real format:
run_scenario(AnthropicProvider, anthropic_response)  # tool_use / tool_result blocks
run_scenario(OpenAIProvider, openai_response)        # function_call / function_call_output items
```

### Run it

<div class="code-title">terminal</div>

```bash
export ANTHROPIC_API_KEY="your-key"   # or: export OPENAI_API_KEY="your-key"
python agent.py
```

If you set both keys, it uses Anthropic unless you add `PROVIDER=openai`. `MODEL` switches models without touching the code.

## Results

**Offline test (real run).** With each provider, the loop took 4 turns and used 4 different tools. It created 6 tasks, built a 3.5 h plan and exported 5 events to the `.ics`:

<div class="code-title">terminal</div>

```console
$ python test_offline.py

[anthropic]
  → read_notes({"filename": "meeting.md"})
  → add_tasks({"tasks": [ ...6 tareas... ]})
  → plan_day({"available_hours": 4})
  → export_calendar({"filename": "tasks_test.ics"})
Agent: Creé 6 tareas. Hoy te entran 3 (3,5 h) y exporté 5 al calendario.

[openai]
  → read_notes({"filename": "meeting.md"})
  → add_tasks({"tasks": [ ...6 tareas... ]})
  → plan_day({"available_hours": 4})
  → export_calendar({"filename": "tasks_test.ics"})
Agent: Creé 6 tareas. Hoy te entran 3 (3,5 h) y exporté 5 al calendario.

Daily plan the model received:
  #1 Enviar textos de la home al cliente (0.5 h, due 2026-12-18)
  #2 Revisar formulario de contacto en iPhone (2 h, due 2026-12-19)
  #3 Instalar certificado SSL del dominio nuevo (1 h, due 2026-12-21)
  Left out: ['Hacer deploy a producción', 'Armar presupuesto anual de hosting', 'Diseñar newsletter de lanzamiento']

OK: same loop, 2 providers. Each one: 4 turns, 6 tasks, a 3.5 h plan, 5 events in the .ics.
```

And when something goes wrong, the tools don't crash the program: they return an error that makes sense. This is what the model "sees" when it gets something wrong:

```text
read_notes("../agent.py")              → Error: I can only read files inside the notes/ folder.
read_notes("nope.md")                  → Error: 'nope.md' does not exist. Available files: ['meeting.md']
add_tasks([{"due": "friday"}])         → invalid date 'friday', use YYYY-MM-DD
update_task(99, status="done")         → Error: task #99 does not exist. Find it first with search_tasks.
export_calendar("/etc/x.ics")          → Error: give just a file name ending in .ics.
```

**Try it with the real model.** These five conversations show each idea from the theory:

1. **From notes to plan.** "Read meeting.md, create the tasks, plan my day with 4 hours and send anything with a date to my calendar." What you should see: 4 chained tools and "before friday" turned into a date.
2. **Composing without a tool of its own.** "Write today's standup." What you should see: several `search_tasks` calls (by status) and a summary written by the model.
3. **Search before acting.** "The SSL task is blocked, the provider isn't answering." What you should see: `search_tasks(text="SSL")` and then `update_task` with status `blocked` and the note.
4. **Error as observation.** "Read the notes from yesterday's meeting." (that file doesn't exist). What you should see: it gets the list of available files and asks you or picks the right one.
5. **The failure you fix with instructions.** Remove today's date from `system_prompt()` and repeat conversation 1. Compare: what date does it put on "before friday"? Put it back and compare again.

After every reply the terminal shows the running token count. Watch how the input tokens grow on every turn: the whole history is resent, including the notes it read.

## Next steps

In about 450 lines we built an assistant that actually saves you time, and inside it are the four pieces of any agent: model, tools, loop and state. Frameworks add convenience on top of this, but they don't change the idea.

To keep going:

- **An MCP server.** Move the tools into an MCP server so you can use them from any compatible client without copying code. That's the next post.
- **Real inputs.** A tool that reads your email or a video call transcript instead of a `.md` file.
- **A real backend.** Swap `tasks.json` for a kanban board's API. Only the functions in `tools.py` change; the loop stays the same.
- **Human confirmation.** Ask "are you sure?" in the terminal before destructive actions, like deleting tasks.
- **Long history.** Summarize the conversation once it passes a certain size, to keep the cost under control.
- **Move it to a framework.** Rebuild the same agent with Strands Agents (from AWS), LangGraph or the Claude Agent SDK. The six tools and the instructions carry over almost unchanged; what changes is that the framework provides the loop, the history and the retries. Doing it after this post helps you see what each one saves you and what it hides.

The full code is in the repository: [github.com/gustavguez/meeting-tasks-agent](https://github.com/gustavguez/meeting-tasks-agent).

If you try it with your own notes, let me know how it went. I'm especially interested in where it gets things wrong: that's where the next post comes from.
