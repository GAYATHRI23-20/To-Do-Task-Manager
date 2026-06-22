# Today's Ledger — To-Do Task Manager

A simple, minimalist To-Do app built with **HTML, CSS, and JavaScript** as part of the ZIGZEX Software Development Internship — Assignment 1.

## Live Preview
Open `index.html` in any browser, or use VS Code's **Live Server** extension for auto-reload while editing.

## Features

- **Add Task** — type a task and press Enter or click "Add Task"
- **Display Tasks** — all tasks shown in a clean, numbered ledger-style list
- **Mark as Completed** — checkbox toggles strikethrough text, a muted color, and a "Done" status tag
- **Edit Task** — update any task's text inline via a prompt
- **Delete Task** — remove any task from the list
- **Search Task** — live filter as you type, case-insensitive
- **Task Counter** — Total, Completed, and Pending counts update automatically
- **Responsive Design** — adapts cleanly across mobile, tablet, and desktop screens

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, flexbox, media queries) |
| Logic | Vanilla JavaScript (no frameworks/libraries) |

## Project Structure

```
ToDoApp/
├── index.html      # App structure
├── style.css       # Styling and responsive layout
├── script.js       # App logic (add/edit/delete/search/complete)
└── README.md
```

## How It Works

- Tasks are stored in a JavaScript array (`tasks`), where each task is an object:
  ```js
  { id: 1718999999999, text: "Buy groceries", completed: false }
  ```
- Every user action (add, edit, delete, toggle complete) updates this array.
- A single `render()` function then redraws the task list and updates the counters — keeping the UI always in sync with the data.
- Search works by filtering the array based on the search input, without modifying the original task list.

## Design Approach

The UI is styled as a minimalist daily ledger/notebook rather than a typical dashboard — using a serif headline, monospace counters, faint paper-line background, and numbered task entries instead of boxed cards.

