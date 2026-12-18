# Weekly Study Planner

A responsive weekly study and schedule planner built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**. Designed for university students, it organizes both recurring weekly timetables and one-time tasks from Monday to Sunday, persists data locally in the browser, and automatically resets recurring courses at the start of every new week.

## Features

- **7-Day Weekly Organization:** Switch between Monday and Sunday via a dedicated navigation bar (`DayNavBar`). The active day is persisted across page reloads.
- **Recurring vs. One-Time Tasks:** Tag each item either as a fixed weekly schedule entry (`isRecurring: true`) or as an occasional one-time task (`isRecurring: false`).
- **Automatic Monday Reset:** Detects when a new calendar week begins (using local date math rather than UTC strings to prevent timezone rollover bugs) and automatically applies weekly cleanup rules:
  - Recurring tasks reset to active (`isCompleted: false`).
  - Completed one-time tasks are removed.
  - Unfinished one-time tasks carry over safely so nothing is lost.
- **Unified Task Workflow:** Mark tasks as finished, restore them with **Undo**, or permanently delete them—always targeted by unique `id` (`crypto.randomUUID()`).
- **Chronological Sorting:** Active and completed tasks are automatically sorted by `startTime` (with `endTime` as tie-breaker) on filtered copies without mutating React state.
- **Form Validation:** Controlled multi-field form enforcing non-empty titles, required start/end times, and strict chronological order (`endTime > startTime`) with inline error feedback.
- **Client-Side Persistence:** Tasks, selected day, and active week marker are stored in `localStorage` with defensive `try/catch` parsing and `Array.isArray` validation.
- **Light & Dark Theme:** Global theme toggle powered by the React Context API (`useTheme`).
- **Responsive Design:** Adapts cleanly from narrow mobile screens (`375px`) to tablets and desktop monitors.

## Architecture & Component Hierarchy

The application follows unidirectional data flow (**Data Down, Actions Up**) with a single source of truth (`StudyTask[]`) centralized in `StudyToDoApp.tsx`.

```text
src/
├── App.tsx              # Application shell mounting ThemeProvider and layout
├── ThemeForApp.tsx      # Global Light/Dark theme context and useTheme hook
├── Header.tsx           # App title bar and theme switcher
├── StudyToDoApp.tsx     # State owner (tasks, selectedDay), localStorage sync, Monday reset & handlers
├── DayNavBar.tsx        # Stateless 7-day tab selector
├── TaskForm.tsx         # Controlled form with local draft state and time validation
├── TaskList.tsx         # Displays chronologically sorted active tasks for the active day
├── FinishedTasks.tsx    # Displays completed tasks with Undo and Delete actions
├── WeekUtils.tsx        # Pure date utilities (getWeekStartId, resetTasksForNewWeek)
└── types.tsx            # Domain TypeScript definitions (DayOfWeek, StudyTask)
```

### Data Model

Instead of maintaining separate arrays for active, completed, and recurring items, every task lives inside a single typed `StudyTask[]` array:

```ts
export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface StudyTask {
  id: string;
  title: string;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  isRecurring: boolean;
  isCompleted: boolean;
}
```

### Local Storage Keys

| Key | Purpose |
| :--- | :--- |
| `weekly_study_tasks` | JSON-serialized `StudyTask[]` array |
| `selected_day` | Last active `DayOfWeek` tab |
| `last_active_week` | Local Monday date (`YYYY-MM-DD`) of the last active week |

## Tech Stack

- **UI Library:** React
- **Language:** TypeScript (strict checking via `tsc -b`)
- **Styling:** Tailwind CSS
- **Build Tool:** Vite (v8.4.3)
- **Persistence:** Browser `localStorage`

## Getting Started

Clone the repository and run the development server locally:

```bash
git clone [https://github.com/koudous-nambiema/weekly-study-planner.git](https://github.com/koudous-nambiema/weekly-study-planner.git)
cd weekly-study-planner
npm install
npm run dev
```

### Quality Checks & Production Build

```bash
# Run full TypeScript project check without emitting files
npx tsc -b --noEmit

# Build optimized production bundle (outputs to dist/)
npm run build

# Preview the production build locally
npm run preview
```

## Key Engineering Decisions & Project Evolution

- **From `string[]` to `StudyTask[]`:** This project started as a minimal single-list task tracker backed by a `string[]` array and separate active/finished lists. It was refactored into a single unified object model (`StudyTask[]`) to eliminate synchronization bugs and enable Undo and weekly reset cleanly.
- **React `<StrictMode>`-Safe Initialization:** The weekly reset check runs as a pure read inside the lazy `useState` initializer, while writing the updated `last_active_week` key is isolated inside `useEffect(..., [])`. This prevents React's double-invocation in development from overwriting the week marker before the reset completes.
- **Timezone-Safe Week Detection:** `getWeekStartId` computes the Monday of the current week using local calendar getters (`getFullYear`, `getMonth`, `getDate`) instead of `toISOString()`, preventing UTC offset bugs around midnight on Mondays.

## Roadmap (Future Improvements)

- Edit existing tasks inline (title, time slot, day, and recurrence).
- Detect time-slot overlaps within the same day.
- Export/import weekly schedules as JSON for backup across devices.
- Live trigger for Monday reset when the app stays open across midnight without reloading.

## Author

**Abdoul-Koudousse NAMBIEMA**
GitHub: [@koudous-nambiema](https://github.com/koudous-nambiema)
