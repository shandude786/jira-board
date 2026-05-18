# Jira Board — Kanban MVP

A minimal Kanban board built with React 18 + Vite. Supports drag-and-drop across three columns with inline-editable cards. No external drag libraries — pure HTML5 Drag API.

---

## Tech Stack

- **React 19** — UI
- **Vite** — build tool and dev server
- **CSS Modules** — scoped component styling
- **HTML5 Drag and Drop API** — native, zero dependencies

---

## Project Structure

```
jira-board/
├── public/
├── src/
│   ├── components/
│   │   ├── Board/
│   │   │   ├── Board.jsx
│   │   │   └── Board.module.css
│   │   ├── Column/
│   │   │   ├── Column.jsx
│   │   │   └── Column.module.css
│   │   └── Card/
│   │       ├── Card.jsx
│   │       └── Card.module.css
│   ├── App.jsx
│   ├── App.module.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```


## Getting Started

### Prerequisites

- Node.js v18 or above
- npm v9 or above

Check your versions:
```bash
node -v
npm -v
```

### Installation

```bash
# 1. Clone or download the project
cd jira-board

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`

---

## Features

- Three columns — **To Do**, **Active**, **Done**
- Drag and drop cards across any column in any direction
- Drop indicator line shows exact insertion point
- Inline editable **title** and **description** on every card
- Live card count badge per column
- No page reload or save button needed — state is in memory

---

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start local dev server at localhost:5173 |
| `npm run build` | Create production build in `/dist` |
| `npm run preview` | Preview the production build locally |

---

## How Drag and Drop Works

The board uses the native **HTML5 Drag and Drop API** — no third-party library.

- `dragstart` — captures the card, its source column, and its index into a `useRef`
- `dragover` — calculates the insertion index by comparing cursor Y position against each card's midpoint
- `drop` — removes the card from the source column array and splices it into the destination at the calculated index
- `dragleave` — clears the drop indicator when the cursor leaves a column
- `dragend` — resets all drag state as a safety fallback

State is managed with a single `useState` object in `Board.jsx` and passed down via props. Drag state uses `useRef` to avoid unnecessary re-renders during the drag.

---

## Component Responsibilities

| Component | Responsibility |
|-----------|---------------|
| `Board` | Holds all card state. Owns drag handlers. Renders three `Column` components. |
| `Column` | Handles `dragover`, `dragleave`, `drop` events. Renders cards and the drop indicator. |
| `Card` | Renders title input and description textarea. Fires `dragstart` and `dragend`. |

---

## Known Limitations (MVP Scope)

- State is in-memory only — refreshing the page resets all cards
- No ability to add or delete cards from the UI
- No card ordering persistence
- No mobile touch support (HTML5 drag does not fire on touch devices)

---

## Planned Improvements (Post-MVP)

- Add / delete cards from the UI
- Persist state to `localStorage`
- Touch drag support via `Pointer Events API`
- Card priority labels or color tags
- Column card limit (WIP limit)
- Smooth drag animation with `Framer Motion`

---

## Troubleshooting

**`Cannot find module vite`**
```bash
rmdir /s /q node_modules
del package-lock.json
npm install
npm run dev
```

**Port already in use**
```bash
npm run dev -- --port 3000
```

**Node version mismatch**
```bash
# Install nvm for Windows and switch to Node 18
nvm install 18
nvm use 18
```

---

## Author

Shanti Lal — Frontend Developer