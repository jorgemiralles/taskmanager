# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

taskmanager is a task management CRUD application: users create, view, update and delete tasks.

- **Stage:** first version implemented, covering the scenarios in `specs/start/taskadmin.feature`.
- **Stack:** static website with HTML, CSS and vanilla JavaScript, storing data in `localStorage`. No dependencies, build step, backend or automated tests.

## Specs

Expected behavior is written in Gherkin under `specs/`. Read the relevant `.feature` file before implementing or changing behavior.

- `specs/start/taskadmin.feature`: the initial CRUD scenarios. They cover successful cases only.
- `specs/start/spec.md`: the technical specification, including file structure, data model, validation and error handling.
- When behavior changes, update the spec in the same change.

## Technical rules

The key constraints from `specs/start/spec.md`, which has the full details:

- **Files:** `index.html`, `css/styles.css`, `js/storage.js` (persistence) and `js/app.js` (state, rendering, events). Only `storage.js` accesses `localStorage`.
- **Scripts:** use classic scripts with `defer`, loading `storage.js` before `app.js`. ES modules do not work when `index.html` is opened directly from disk.
- **Storage:** all tasks are one JSON array under the key `taskmanager.tasks`.
- **Task fields:** `id`, `title`, `date`, `description`, `status`. Only `description` is optional. Status is `Pending`, `In Progress` or `Completed`.
- **Identity:** find tasks by `id`, never by title, because titles can repeat.
- **Dates:** keep them as `YYYY-MM-DD` strings. Converting with `new Date()` can shift the day.
- **Changes:** save the new array first, then update memory and render, so the screen matches what is stored if saving fails.
- **Unreadable data:** show an error and disable the form. Never overwrite stored data that could not be loaded.
- **User text:** insert it with `textContent` or form `value`, never `innerHTML`.

## Git

- The intended default branch is `main`. Do feature work on separate branches.
- Commit or push only when asked.
- Never commit secrets, such as `.env` files, API keys or credentials.

## Commands

No install or build. Open `index.html` in a browser to run it.

## Keeping this file useful

Update this file in the same change that alters the stack, commands or architecture. Include only verified facts, and remove placeholders as they are filled in.
