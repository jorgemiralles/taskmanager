# Technical specification: Task management

Implements the behavior in [taskadmin.feature](./taskadmin.feature).

## 1. Scope

A single-page static website where a user can create, view, update and delete tasks. Tasks are stored in the browser.

**Out of scope:** automated tests, backend, user accounts, sync between browsers or devices, search, filtering and sorting.

## 2. Stack

| Area | Choice |
|---|---|
| Markup | HTML5 |
| Styles | Plain CSS |
| Logic | Vanilla JavaScript (ES2020+) |
| Storage | `localStorage` |
| Dependencies | None |
| Build step | None |

The app must work by opening `index.html` directly. For that reason, use classic scripts with `defer`, not ES modules, which browsers block on `file://` URLs.

Support the current versions of Chrome, Edge, Firefox and Safari.

## 3. File structure

```
index.html        Page structure: form, task list, message area
css/styles.css    All styles
js/storage.js     Reads and writes tasks in localStorage
js/app.js         State, rendering and event handling
```

`storage.js` loads before `app.js`. Only `storage.js` accesses `localStorage`.

## 4. Data model

| Field | Type | Required | Rules |
|---|---|---|---|
| `id` | string | Yes | Generated with `crypto.randomUUID()`; never changes |
| `title` | string | Yes | Trimmed; 1 to 100 characters; duplicates allowed |
| `date` | string | Yes | `YYYY-MM-DD`; past dates allowed |
| `description` | string | No | Trimmed; up to 500 characters; defaults to `""` |
| `status` | string | Yes | `Pending`, `In Progress` or `Completed`; defaults to `Pending` |

Update and delete find tasks by `id`, not by title.

Keep `date` as a string and display it as stored. Converting it with `new Date()` can shift the day in some time zones.

## 5. Storage

All tasks are saved as one JSON array under the key `taskmanager.tasks`:

```json
[
  {
    "id": "3f2b8c1e-5d4a-4e6f-9a7b-1c2d3e4f5a6b",
    "title": "Buy groceries",
    "date": "2027-01-15",
    "description": "Milk, bread and eggs",
    "status": "Pending"
  }
]
```

`storage.js` exposes two functions:

| Function | Behavior |
|---|---|
| `loadTasks()` | Returns the saved array, or `[]` if the key does not exist. Throws if the data cannot be read or is not a JSON array. |
| `saveTasks(tasks)` | Replaces the saved array. Throws if the browser rejects the write. |

The app starts with no tasks. The tasks in the feature file's `Background` are example data and must not be preloaded.

## 6. User interface

The page has three parts:

1. **Message area** for errors, with `role="alert"`, above the rest.
2. **Form**, used for both creating and editing:
   - Title: `<input type="text">`
   - Date: `<input type="date">`
   - Description: `<textarea>`
   - Status: `<select>`
   - Submit button: "Add task", or "Save changes" when editing
   - Cancel button: visible only when editing
3. **Task list**: one card per task with title, status, date, description (if any) and actions (Edit, Delete). When empty, it shows "No tasks yet."

Requirements:

- Every form field has a `<label>`.
- All actions work with the keyboard, with visible focus.
- Status is shown as text, not by color alone.
- On wide screens the form sits beside the task list; on narrow screens it sits above it. The layout is usable from 320px wide.
- Colors follow the system's light or dark setting.

## 7. Behavior

`app.js` keeps two values in memory: `tasks` (the array) and `editingId` (the task being edited, or `null`).

| Scenario | Behavior |
|---|---|
| View all tasks | On page load, call `loadTasks()` and render every task in creation order. |
| Create a task | On submit with `editingId` null, validate, add a task with a new `id` to the end, save, render and reset the form. |
| Update a task | Edit fills the form and sets `editingId`. On submit, validate, replace the fields while keeping `id` and position, save, render and leave edit mode. Cancel leaves edit mode without saving. |
| Delete a task | Ask with `confirm()`. If accepted, remove the task, save and render. If it was being edited, leave edit mode and reset the form. |

For every change, build the new array, save it, and only then replace `tasks` in memory. If saving fails, the screen still matches what is stored.

Insert user text with `textContent` or form `value`, never `innerHTML`, so that task text cannot run as code.

## 8. Validation and errors

Use native HTML validation (`required`, `maxlength`, `type="date"`). Also reject a title that is empty after trimming.

| Case | Result |
|---|---|
| Invalid field | The task is not saved and the browser shows the problem on the field |
| Saved data cannot be read | Show "Saved tasks could not be loaded." and disable the form, so the stored data is not overwritten |
| Saving fails | Show "The task changes could not be saved." and keep the form contents |

## 9. Limitations

- Tasks exist only in the browser where they were created, and clearing site data deletes them.
- Data is not encrypted, so it is not suitable for sensitive information.
- If the app is open in two tabs, the last save wins.
- `crypto.randomUUID()` requires HTTPS, `localhost` or a local file. It is not available on a plain `http://` site.

## 10. Completion criteria

- The four scenarios in `taskadmin.feature` work when followed manually in the browser.
- Tasks remain after reloading the page.
- The validation and error cases in section 8 behave as described.
- The browser console shows no errors during normal use.
