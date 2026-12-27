# Kazi List

A keyboard-accessible, offline-ready task manager built with vanilla HTML, CSS, and JavaScript that persists tasks, name greetings, and priority preferences in `localStorage`.

![Kazi List screenshot](screenshot.png)

Live app: https://PeterKebaso2026.github.io/phase2-javascript/week4-tasks/

## Features

- Add, edit, complete, and delete tasks
- Due dates and overdue highlighting
- Filter by status with live counts (`All`, `Active`, `Done`, `Overdue`, `Due this week`) and case-insensitive search (focus with `/` outside inputs)
- Persistent `localStorage` state plus JSON backup export
- Keyboard navigation, `/` search shortcut (outside inputs), focus restoration after delete, and `aria-live` announcements

## What I Learned

Wiring derived counts, search filtering, and context-aware empty states inside a single `renderTasks()` flow made it much clearer why temporary UI state (`searchTerm`, `editingId`) should stay separate from `localStorage`. The trickiest part was tracking down a stray brace that kept `renderTasks()` open and removing a duplicate input in `index.html` while keeping focus management intact.

## How to Run

Open `index.html`, or visit the live link.
