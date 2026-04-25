# Implementation Plan: Personal Dashboard

## Overview

Build a single-page personal dashboard using vanilla HTML, CSS, and JavaScript with no backend. All state is persisted via `localStorage`. The implementation is broken into self-contained steps that each wire into the page before moving on, so there is no orphaned code at any stage.

## Tasks

- [x] 1. Set up project structure and base HTML shell
  - Create `index.html` with semantic layout sections for each widget (greeting, focus timer, to-do list, quick links)
  - Create `styles.css` with CSS custom properties for colour scheme, typographic scale, and spacing
  - Create `main.js` as the entry point that imports/initialises each widget module
  - Apply colour and font-size values that meet WCAG 2.1 AA contrast requirements for normal text
  - _Requirements: 9.2, 10.3, 10.4_

- [x] 2. Implement the Greeting Widget
  - [x] 2.1 Implement time and date display
    - Write `greeting.js` that reads `new Date()` and renders the current time (HH:MM) and the full date (weekday, month, day number) into the DOM
    - Set up a `setInterval` that refreshes the displayed time every 60 seconds
    - _Requirements: 1.1, 1.2_

  - [x] 2.2 Implement time-based greeting message
    - Add logic that maps the current hour to "Good morning" (05–11), "Good afternoon" (12–17), "Good evening" (18–21), or "Good night" (22–04)
    - _Requirements: 1.3, 1.4, 1.5, 1.6_

  - [ ] 2.3 Write unit tests for greeting logic
    - Test each hour-boundary transition (04:59 → night, 05:00 → morning, 11:59 → morning, 12:00 → afternoon, 17:59 → afternoon, 18:00 → evening, 21:59 → evening, 22:00 → night)
    - Test that the date string includes weekday, month name, and day number
    - _Requirements: 1.3, 1.4, 1.5, 1.6_

- [x] 3. Implement the Focus Timer
  - [x] 3.1 Implement timer state and countdown logic
    - Write `focusTimer.js` that maintains `remainingSeconds` (initialised to 1500) and a `timerId` reference
    - Implement `start()`, `stop()`, and `reset()` functions using `setInterval` / `clearInterval`
    - Ensure `reset()` clears any active interval and restores `remainingSeconds` to 1500
    - Auto-stop and apply a "session ended" visual indicator when `remainingSeconds` reaches 0
    - _Requirements: 2.1, 2.2, 2.4, 2.5, 2.6_

  - [x] 3.2 Implement MM:SS display and control wiring
    - Render remaining time in MM:SS format, updating every second while running
    - Wire Start, Stop, and Reset buttons to the corresponding functions
    - _Requirements: 2.3, 2.7_

  - [ ] 3.3 Write unit tests for timer logic
    - Test initial state is 25:00
    - Test that `start()` decrements seconds correctly after one tick
    - Test that `stop()` pauses without resetting the value
    - Test that `reset()` restores to 25:00 regardless of current state
    - Test that the timer stops automatically at 00:00 and sets the ended indicator
    - _Requirements: 2.1, 2.2, 2.4, 2.5, 2.6_

- [x] 4. Implement Local Storage helpers
  - Write `storage.js` with `loadJSON(key, fallback)` and `saveJSON(key, value)` utilities
  - `loadJSON` must catch JSON parse errors and return the `fallback` value, overwriting the malformed entry
  - Use stable key constants: `TASKS_KEY = 'pd_tasks'` and `LINKS_KEY = 'pd_links'`
  - _Requirements: 8.1, 8.4, 8.5_

  - [ ] 4.1 Write unit tests for storage helpers
    - Test that `loadJSON` returns the fallback when the key is absent
    - Test that `loadJSON` returns the fallback and overwrites the entry when the stored value is malformed JSON
    - Test that `saveJSON` round-trips a value correctly
    - _Requirements: 8.2, 8.3, 8.4, 8.5_

- [x] 5. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Implement the To-Do List — add and display tasks
  - [x] 6.1 Implement task data model and rendering
    - Write `todoList.js` with a `tasks` array where each task has `{ id, text, completed }`
    - Implement `renderTasks()` that clears and re-renders the task list from the array
    - On module init, load tasks from `storage.loadJSON(TASKS_KEY, [])` and call `renderTasks()`
    - _Requirements: 3.5, 8.2_

  - [x] 6.2 Implement add-task functionality
    - Add an input field and submit button to the to-do section in HTML
    - On submit, validate that the trimmed input is non-empty; if empty, retain focus on the input and do nothing
    - On valid submit, push a new task object to `tasks`, persist via `saveJSON`, and re-render
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

  - [ ] 6.3 Write unit tests for add-task logic
    - Test that submitting a non-empty string appends a task with `completed: false`
    - Test that submitting an empty or whitespace-only string does not modify the task array
    - Test that the task array is written to storage after a successful add
    - _Requirements: 3.2, 3.3, 3.4_

- [x] 7. Implement the To-Do List — edit tasks
  - [x] 7.1 Implement inline edit mode
    - Add an edit button to each rendered task item
    - When the edit button is clicked, replace the text display with a pre-populated `<input>` and show Confirm/Cancel controls
    - On confirm with a non-empty value, update `task.text`, persist, and re-render
    - On confirm with an empty/whitespace value, discard and re-render without changes
    - On cancel, discard and re-render without changes
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

  - [ ] 7.2 Write unit tests for edit-task logic
    - Test that confirming with a new non-empty value updates the task text and persists
    - Test that confirming with an empty value leaves the task text unchanged
    - Test that cancelling leaves the task text unchanged
    - _Requirements: 4.3, 4.4, 4.5_

- [x] 8. Implement the To-Do List — complete and delete tasks
  - [x] 8.1 Implement completion toggle
    - Add a checkbox or toggle button to each task item
    - On activation, flip `task.completed`, apply/remove the completion visual style, persist, and re-render
    - _Requirements: 5.1, 5.2, 5.3, 3.4_

  - [x] 8.2 Implement delete task
    - Add a delete button to each task item
    - On activation, remove the task from the array, persist, and re-render
    - _Requirements: 5.4, 5.5, 3.4_

  - [ ] 8.3 Write unit tests for complete and delete logic
    - Test that toggling an incomplete task sets `completed: true` and persists
    - Test that toggling a complete task sets `completed: false` and persists
    - Test that deleting a task removes it from the array and persists
    - _Requirements: 5.2, 5.3, 5.5_

- [x] 9. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Implement Quick Links — display and open links
  - [x] 10.1 Implement link data model and rendering
    - Write `quickLinks.js` with a `links` array where each link has `{ id, label, url }`
    - Implement `renderLinks()` that clears and re-renders each link as an `<a target="_blank">` element
    - On module init, load links from `storage.loadJSON(LINKS_KEY, [])` and call `renderLinks()`
    - _Requirements: 6.1, 6.2, 6.3, 8.3_

  - [ ] 10.2 Write unit tests for link rendering
    - Test that each link renders with the correct label and `href`
    - Test that links have `target="_blank"`
    - _Requirements: 6.1, 6.2_

- [x] 11. Implement Quick Links — add and delete links
  - [x] 11.1 Implement add-link functionality
    - Add label and URL input fields plus a submit button to the quick links section in HTML
    - On submit, validate that both label and URL are non-empty; if either is missing, display an inline validation message identifying the missing field
    - On valid submit, push a new link object to `links`, persist via `saveJSON`, and re-render
    - _Requirements: 7.1, 7.2, 7.3_

  - [x] 11.2 Implement delete-link functionality
    - Add a delete button to each rendered link item
    - On activation, remove the link from the array, persist, and re-render
    - _Requirements: 7.4, 7.5_

  - [ ] 11.3 Write unit tests for add and delete link logic
    - Test that submitting a valid label and URL appends the link and persists
    - Test that submitting with an empty label shows a validation message and does not add the link
    - Test that submitting with an empty URL shows a validation message and does not add the link
    - Test that deleting a link removes it from the array and persists
    - _Requirements: 7.2, 7.3, 7.5_

- [x] 12. Wire all modules into main.js and finalise the page
  - Import and initialise `greeting.js`, `focusTimer.js`, `todoList.js`, and `quickLinks.js` from `main.js`
  - Verify the full page renders all four widgets on load with data restored from `localStorage`
  - Confirm all interactive controls (buttons, inputs, toggles) respond within 100 ms
  - _Requirements: 9.1, 9.2, 10.1, 10.2_

- [x] 13. Final checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- The implementation language is vanilla HTML, CSS, and JavaScript (no frameworks or build tools required)
- All four widget modules are independent and can be developed in parallel after step 4
- `storage.js` must be completed before any widget that reads/writes `localStorage`
- No property-based tests are included because the design document contains no Correctness Properties section
