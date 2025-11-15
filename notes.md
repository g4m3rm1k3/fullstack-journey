# Notes - Tutorial 2: How to Learn Like an Engineer

## TDD Learning Loop

1. **Write a goal** - what should happen
2. **Predict** - what will the code do?
3. **Test** - verify you assumption
4. **Reflect** - why did it pass/fail?
5. **Refactor** - Simplify without changing behavior
6. **Repeat**

## Markdown

- **Bold** and _italic_ help organize thinking
- Inline `code` improves recall

```js
console.log("This renders in color");
```

## Goal

I want to verify that my folder structure exists as expected

## Powershell vs Bash (Setup Script Notes)

| Concept                | Bash                 | Powershell            | Meaning                   |
| ---------------------- | -------------------- | --------------------- | ------------------------- |
| Print Text             | `echo`               | `Write-Host`          | Output to console         |
| Check if folder exists | `[ -d folder ] `     | `Test-Path "folder"`  | Returns True/False        |
| Conditional            | `&&`                 | `if{} else {}`        | Then / else               |
| Script file            | `.sh`                | `.ps1`                | File extension difference |
| Run Script             | `./scripts/setup.sh` | `.\scripts\setup.ps1` | Command to execute        |

## Git Snapshot Concept

- Each commit = a verified checkpoint
- "Version control" means I can experiment without fear.

## Tutorial 4 - Working on Coding Exercises

### TDD Cycle Recap

1. **Write goal** -> What should happen
2. **Predict** -> What do I expect the result to be?
3. **Act** -> Write minimal code.
4. **Test** -> Verify automatically or manually.
5. **Reflect** -> Why did it pass or fail?
6. **Refactor** -> Simplify while keeping behavior.

### Exercise 001 - Hello World

- Wrote '001-hello_world.html'
- Learned to manipulate the DOM with getElementById
- Verified manually (visual check)
- Added simple automated test with assertEqual()
- Ran structure test using setup.ps1/setup.sh
- Realized: even "Hello, World!" can follow TDD discipline

### Reflection

TDD is not just about tools - it's a **way of thinking**.
Even in HTML, I can predict, verify, and document outcomes before moving forward.

## Tutorial 5 - Setting up the Development Environment

### Installed tools

- Git
- Node.js
- npm
- VS Code
- Browser

### Scripts and Automation

- dev-check.ps1/ dev-check.sh validate setup
- Tests run before coding = TDD for infrastructure

### Concepts

| Term        | Definition                    | Analogy                         |
| ----------- | ----------------------------- | ------------------------------- |
| Interpreter | Reads code line by line       | Translator reading script aloud |
| Compiler    | Converts code to another form | Translator writing a book       |
| Runtime     | Where code executes           | Stage for actors                |
| Environment | Sum of tools and settings     | The entire theatre              |

## Tutorial 6 - Unconventional Advice

### Meta-Loop

- Treat learning as experimentation.
- Track topics in study-tracker.md.
- Automate logs with log-study.ps1/sh.

## Tutorial 7 - Are Programmers Doomed? Is AI Taking Over?

### Key Ideas

- AI is a **multiplier**, not a replacement.
- Real power = understanding _why_ code works.
- Create /research folder to safely experiment with AI.
- Every AI use should follow TDD: Predict -> Generate -> Verify -> Reflect.

### Reflection

> "AI can write code, but it can't understand _why_ that code matters. That's your job."

## Tutorial 8 - How to Use AI to Your Advantage

### Key Takeaways

- AI is part of my workflow, not a shortcut.
- Use prompt templates like reusable code.
- Every AI use must include:
  - Goal
  - Context
  - Requirements
  - Verification
- Results are recorded under /research

## Tutorial 9 - Understanding a Computer

### Core Concepts

- Computer = machine that manipulates binary data.
- CPU executes instructions (Fetch-Decode-Execute cycle).
- RAM temporarily stores data; storage is permanent
- Bus Connects CPU <-> Memory <-> I/O.

### Hands-On

- Built a small memory simulator in JS.
- Simulated writing and reading memory.
- Understand that variables = memory addresses + values.

### Reflection

> "When I write `let x = 5`, I'm telling a CPU to reserve memory, store a value, and label it for later use."
