# Kanban Project Management

A local‑first Kanban project management web app built with React + Vite + Tailwind. It supports multi‑project boards, drag‑and‑drop tasks, member invites, progress tracking, and CSV export. All data lives in the browser via localStorage — no backend required.

## Features

- Projects owned per user; only the signed‑in user sees their projects
- Clean Kanban board (To Do, In Progress, Done)
- Drag‑and‑drop tasks between columns (HTML5 DnD)
- Quick‑add task in the To Do column (Enter or Add)
- Assign task to members directly on each card
- Invite members via email (stored locally per project)
- Progress header shows % Done of total tasks
- Reports page with cross‑project summary
- Export tasks to CSV per project
- Local‑first persistence with live updates (no server)

## Tech Stack

- React 19, Vite 7, Tailwind CSS 4
- Chart.js for light charts
- localStorage for persistence (per project)
- HTML5 Drag & Drop

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build production bundle
npm run build

# Preview the production build
npm run preview
```

## Project Structure (selected)

- `src/App.jsx` — app shell and page switching (Landing/Login/Register/Home/Reports/Workspace)
- `src/pages/Landing.jsx` — marketing landing page
- `src/pages/Login.jsx`, `src/pages/Register.jsx` — local auth screens
- `src/pages/Home.jsx` — projects list (create, rename, delete, search)
- `src/pages/Reports.jsx` — aggregated report across projects
- `src/pages/Workspace.jsx` — workspace layout (profile, stats, members + Kanban)
- `src/components/kanban/*` — Kanban UI (board, columns, cards, header, actions)
- `src/components/TeamMembers.jsx` — members UI + invite modal (per project)
- `src/components/Sidebar.jsx` — app sidebar (no direct Project link)
- `src/data/authStore.jsx` — local auth
- `src/data/workspacesStore.jsx` — projects store (per user, ownerId)
- `src/data/taskStore.jsx` — tasks store (per project)
- `src/data/membersStore.jsx` — members store (per project)

## Data Model (localStorage)

- Users
  - Key: `skill-tracker:users`
  - Shape: `{ id, name, email, password }`
  - Current session: `skill-tracker:current-user` → user.id
- Workspaces (Projects)
  - Key: `skill-tracker:workspaces`
  - Shape: `{ id, name, createdAt, ownerId }`
  - Current workspace: `skill-tracker:current-workspace` → workspace.id
- Tasks (Per project)
  - Key: `skill-tracker:tasks:<workspaceId>`
  - Shape: `{ id, title, status: "To Do"|"In Progress"|"Done", assignee }`
- Members (Per project)
  - Key: `skill-tracker:members:<workspaceId>`
  - Shape: `{ id, name, email, status }`

## App Flow

- Landing → CTA Login/Register; features aligned with the app
- Auth → Local‑storage login/register; Back to Landing available
- Home → Shows projects owned by current user; create via quick templates or modal (floating + button). Rename/Delete via modals. Search by name. Open project sets current workspace and navigates to Workspace.
- Workspace → Back button (no sidebar). Profile + Stats + Members. Kanban board with add/drag/assign and export CSV.
- Reports → Table with totals and status breakdown per project.

## Kanban Board

- Columns: To Do, In Progress, Done
- Add Task: quick input at top of To Do column (Enter key supported)
- Drag & Drop: move tasks between columns; status updates persist
- Assign: dropdown inside each card to set assignee
- Export CSV: downloads `tasks.csv` for current project

## Members & Invites

- Project members are stored in `membersStore`
- Invite modal accepts an email and adds a member record for current project
- Avatars use initials; hover tooltips show names

## Progress, Statistics, Reports

- Workspace header progress = `% Done`
- Statistics page listens for `tasks-updated` events and re‑computes counters
- Reports aggregates members/tasks per project from localStorage

## Events & Live Updates

- `taskStore.setTasks()` → dispatches `tasks-updated`
- `membersStore.setMembers()` → dispatches `members-updated`
- UI subscribes to these events to update counts/charts immediately

## Deployment

- Static site — no server required
- Build: `npm run build` (output in `dist/`)
- Host on Vercel/Netlify/S3/etc. (Publish directory: `dist`)
- For GitHub Pages (subpath), configure `base` in `vite.config.js`

## Customization

- Branding: `index.html` title, `src/components/Sidebar.jsx` brand, `src/pages/Landing.jsx` copy
- Quick templates: `DUMMY_PROJECTS` in `Home.jsx`
- Add new pages: wire via `Sidebar.jsx` and `App.jsx`

## Security & Limitations

- Local‑first by design: all data is stored in the user’s browser
- Passwords stored as plain text in localStorage (demo/dev use only)
- No deep‑link routing (page state managed in app)
- No server sync or multi‑user sharing yet

## Roadmap Ideas

- CSV Import (complement to Export)
- Project sharing/permissions ("Shared with me")
- Deep‑link routing
- Dark mode
- Activity log / audit trail

## Credits

Built by Muhamad Rifai with Vibe Coding support.
