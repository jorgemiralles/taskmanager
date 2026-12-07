# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

taskmanager is a task management CRUD application: users create, view, update and delete tasks.

- **Stage:** specification only. There is no application code yet, and the tech stack has not been chosen.
- Do not assume a language, framework, database or test runner. Confirm the choice with the owner before scaffolding, then record it here.

## Specs

Expected behavior is written in Gherkin under `specs/`. Read the relevant `.feature` file before implementing or changing behavior.

- `specs/start/taskadmin.feature`: the initial CRUD scenarios. They cover successful cases only; validation and error handling are not specified yet, so ask rather than invent rules.
- When behavior changes, update the spec in the same change.
- Reuse existing step wording where possible, so step definitions can be shared.

## Task model

| Field | Notes |
|---|---|
| `title` | Text. The scenarios identify tasks by title, but uniqueness is not specified. |
| `date` | Written as `YYYY-MM-DD` in the specs. Whether it is a due date is not specified. |
| `description` | Text |
| `status` | The specs use `Pending`, `In Progress` and `Completed`. |

## Git

- The intended default branch is `main`. Do feature work on separate branches.
- Commit or push only when asked.
- Never commit secrets, such as `.env` files, API keys or credentials.

## Commands

None yet. When tooling is added, list the exact commands to install, run, test (including a single scenario), lint and build.

## Keeping this file useful

Update this file in the same change that alters the stack, commands, task model or architecture. Include only verified facts, and remove placeholders as they are filled in.
