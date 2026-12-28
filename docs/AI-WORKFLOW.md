# How AI coding agents are used

I build this site with AI coding agents (Claude Code) as a tool. I plan the work, the agent drafts it, and I review the result. What keeps that reliable is the setup around the agent:

- **Instructions:** a workspace `AGENTS.md` holds the rules for all projects (scope, Git, writing style, limits of the home server). This repository's [AGENTS.md](../AGENTS.md) adds its own, for example to read the bundled Next.js docs first, because the framework is newer than the model's training.
- **State:** a local backlog with one item per change and dated notes, the Git history and these documents. The next session continues from there.
- **Checks:** generated code passes the same [tests and budgets](ARCHITECTURE.md#tests) as mine.
- **Scope:** one item at a time, small commits, no unrelated refactoring, no new dependency without a clear need. Done means that the checks pass and the change was seen working.
- **Release:** nothing is pushed or released without my approval. I look at it on the [preview](OPERATIONS.md#releasing) first.
- **End of a session:** the agent stops what it started, removes scratch files and reports what is left.

The [colophon](https://akoskappel.dev/colophon) shows the same as a diagram.
