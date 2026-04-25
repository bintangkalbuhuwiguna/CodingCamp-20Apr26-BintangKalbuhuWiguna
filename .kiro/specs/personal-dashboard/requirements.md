# Requirements Document

## Introduction

A personal dashboard web app built with vanilla HTML, CSS, and JavaScript that runs entirely in the browser with no backend. It provides a clean, minimal interface with four core widgets: a time/date greeting, a focus timer, a to-do list, and a quick links panel. All user data is persisted using the browser's Local Storage API. The app can be used as a standalone web page or packaged as a browser extension.

## Glossary

- **Dashboard**: The main single-page web application containing all widgets.
- **Greeting_Widget**: The UI component that displays the current time, date, and a time-based greeting message.
- **Focus_Timer**: The UI component that implements a 25-minute countdown timer with start, stop, and reset controls.
- **Todo_List**: The UI component that manages a list of user-defined tasks.
- **Task**: A single to-do item with a text description and a completion state.
- **Quick_Links**: The UI component that displays a collection of user-defined shortcut buttons to external URLs.
- **Link**: A single quick-link entry consisting of a label and a URL.
- **Local_Storage**: The browser's `localStorage` API used for client-side data persistence.
- **Modern_Browser**: Chrome, Firefox, Edge, or Safari in a current stable release.

---

## Requirements

### Requirement 1: Time and Date Greeting

**User Story:** As a user, I want to see the current time, date, and a contextual greeting when I open the dashboard, so that I have an immediate sense of the time of day without checking elsewhere.

#### Acceptance Criteria

1. THE Greeting_Widget SHALL display the current time in hours and minutes, updated every 60 seconds.
2. THE Greeting_Widget SHALL display the current date including the day of the week, month, and day number.
3. WHEN the local time is between 05:00 and 11:59, THE Greeting_Widget SHALL display the greeting "Good morning".
4. WHEN the local time is between 12:00 and 17:59, THE Greeting_Widget SHALL display the greeting "Good afternoon".
5. WHEN the local time is between 18:00 and 21:59, THE Greeting_Widget SHALL display the greeting "Good evening".
6. WHEN the local time is between 22:00 and 04:59, THE Greeting_Widget SHALL display the greeting "Good night".

---

### Requirement 2: Focus Timer

**User Story:** As a user, I want a 25-minute countdown timer with start, stop, and reset controls, so that I can use the Pomodoro technique to manage focused work sessions.

#### Acceptance Criteria

1. THE Focus_Timer SHALL initialise with a countdown value of 25 minutes and 00 seconds (25:00).
2. WHEN the user activates the start control, THE Focus_Timer SHALL begin counting down in one-second intervals.
3. WHILE the Focus_Timer is counting down, THE Focus_Timer SHALL update the displayed time every second.
4. WHEN the user activates the stop control, THE Focus_Timer SHALL pause the countdown and retain the current remaining time.
5. WHEN the user activates the reset control, THE Focus_Timer SHALL stop any active countdown and restore the displayed time to 25:00.
6. WHEN the countdown reaches 00:00, THE Focus_Timer SHALL stop automatically and display a visual indication that the session has ended.
7. WHILE the Focus_Timer is counting down, THE Focus_Timer SHALL display the remaining time in MM:SS format.

---

### Requirement 3: To-Do List — Add and Display Tasks

**User Story:** As a user, I want to add tasks to a list and have them saved automatically, so that my to-do items persist across browser sessions.

#### Acceptance Criteria

1. THE Todo_List SHALL provide an input field and a submit control for entering new task text.
2. WHEN the user submits a non-empty task text, THE Todo_List SHALL append a new Task with the provided text and an incomplete state to the list.
3. IF the user submits an empty or whitespace-only task text, THEN THE Todo_List SHALL not create a Task and SHALL retain focus on the input field.
4. WHEN a Task is added, edited, completed, or deleted, THE Todo_List SHALL write the current task collection to Local_Storage.
5. WHEN the Dashboard loads, THE Todo_List SHALL read the task collection from Local_Storage and render all previously saved Tasks.

---

### Requirement 4: To-Do List — Edit Tasks

**User Story:** As a user, I want to edit the text of an existing task, so that I can correct or update task descriptions without deleting and re-adding them.

#### Acceptance Criteria

1. THE Todo_List SHALL provide an edit control for each Task in the list.
2. WHEN the user activates the edit control for a Task, THE Todo_List SHALL replace the Task's text display with an editable input field pre-populated with the current task text.
3. WHEN the user confirms the edit with a non-empty value, THE Todo_List SHALL update the Task's text to the new value and return to the display state.
4. IF the user confirms the edit with an empty or whitespace-only value, THEN THE Todo_List SHALL not update the Task and SHALL return the Task to its previous display state.
5. WHEN the user cancels the edit, THE Todo_List SHALL discard any changes and return the Task to its previous display state.

---

### Requirement 5: To-Do List — Complete and Delete Tasks

**User Story:** As a user, I want to mark tasks as done and delete tasks I no longer need, so that I can track progress and keep my list tidy.

#### Acceptance Criteria

1. THE Todo_List SHALL provide a completion toggle control for each Task.
2. WHEN the user activates the completion toggle for an incomplete Task, THE Todo_List SHALL mark the Task as complete and apply a distinct visual style to indicate completion.
3. WHEN the user activates the completion toggle for a complete Task, THE Todo_List SHALL mark the Task as incomplete and remove the completion visual style.
4. THE Todo_List SHALL provide a delete control for each Task.
5. WHEN the user activates the delete control for a Task, THE Todo_List SHALL remove that Task from the list and from Local_Storage.

---

### Requirement 6: Quick Links — Display and Open Links

**User Story:** As a user, I want to see my saved favourite websites as clickable buttons, so that I can navigate to them quickly from the dashboard.

#### Acceptance Criteria

1. THE Quick_Links SHALL render each saved Link as a labelled button or anchor element.
2. WHEN the user activates a Link button, THE Quick_Links SHALL open the associated URL in a new browser tab.
3. WHEN the Dashboard loads, THE Quick_Links SHALL read the link collection from Local_Storage and render all previously saved Links.

---

### Requirement 7: Quick Links — Add and Delete Links

**User Story:** As a user, I want to add and remove quick links, so that I can customise my shortcut panel to reflect my current favourite sites.

#### Acceptance Criteria

1. THE Quick_Links SHALL provide input fields for a link label and a link URL, and a submit control for adding a new Link.
2. WHEN the user submits a Link with a non-empty label and a non-empty URL, THE Quick_Links SHALL add the Link to the collection and persist the updated collection to Local_Storage.
3. IF the user submits a Link with an empty label or an empty URL, THEN THE Quick_Links SHALL not create the Link and SHALL display an inline validation message identifying the missing field.
4. THE Quick_Links SHALL provide a delete control for each Link.
5. WHEN the user activates the delete control for a Link, THE Quick_Links SHALL remove that Link from the collection and from Local_Storage.

---

### Requirement 8: Local Storage Persistence

**User Story:** As a user, I want all my tasks and links to be automatically saved and restored, so that I never lose my data when I close or refresh the browser.

#### Acceptance Criteria

1. THE Dashboard SHALL store the task collection and the link collection as separate entries in Local_Storage using stable, documented key names.
2. WHEN Local_Storage contains no entry for the task collection, THE Todo_List SHALL initialise with an empty task list.
3. WHEN Local_Storage contains no entry for the link collection, THE Quick_Links SHALL initialise with an empty link collection.
4. IF Local_Storage contains a malformed or unparseable entry for the task collection, THEN THE Todo_List SHALL initialise with an empty task list and SHALL overwrite the malformed entry.
5. IF Local_Storage contains a malformed or unparseable entry for the link collection, THEN THE Quick_Links SHALL initialise with an empty link collection and SHALL overwrite the malformed entry.

---

### Requirement 9: Browser Compatibility and Deployment

**User Story:** As a user, I want the dashboard to work in any modern browser and be usable as a standalone page or browser extension, so that I can access it in my preferred environment.

#### Acceptance Criteria

1. THE Dashboard SHALL function correctly in the current stable release of Chrome, Firefox, Edge, and Safari without requiring any plugins or polyfills.
2. THE Dashboard SHALL operate as a self-contained set of static files (HTML, CSS, JavaScript) with no dependency on a backend server.
3. WHERE the Dashboard is packaged as a browser extension, THE Dashboard SHALL load and operate correctly as a new-tab override or extension popup page.

---

### Requirement 10: Performance and Visual Design

**User Story:** As a user, I want the dashboard to load quickly and respond immediately to my interactions, so that it feels fast and does not interrupt my workflow.

#### Acceptance Criteria

1. THE Dashboard SHALL render all widgets and display the initial time and greeting within 2 seconds of the page load event on a standard desktop connection.
2. WHEN the user interacts with any control (button, input, toggle), THE Dashboard SHALL reflect the resulting UI change within 100 milliseconds.
3. THE Dashboard SHALL apply a consistent visual hierarchy using typographic scale and spacing so that each widget is visually distinct.
4. THE Dashboard SHALL use a colour scheme and font sizes that meet WCAG 2.1 AA contrast requirements for normal text.
