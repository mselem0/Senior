# Rehlti — Native macOS Editorial UI/UX Redesign Plan

> **Status:** Approved Design Specification (Ready for Phased Implementation)  
> **Target Platform:** macOS / Desktop Only (`100dvh` full-viewport desktop workspace — zero mobile-first compromises)  
> **Design References:** Bear · Craft · Arc · Xcode · Things 3  
> **Visual Identity:** Warm Editorial Paper & Ink (`#FAF9F6` Light / `#171615` Dark), native macOS sidebar vibrancy on outer chrome only, solid crisp content panes, `1px` hairlines, strict progressive disclosure, and docked split-view architecture.

---

## 1. Root-Cause Diagnosis of the Current UI

An audit of `app/src/ui/*.css` and `app/src/screens/*.jsx` identified five structural causes behind the current visual clutter and broken feel:

1. **"Blown-Up Mobile App" Geometry on Desktop:**
   - `.page` (`app/src/ui/components.css`) locks screens to a centered `740px–880px` column filled with oversized `22px`-radius iOS Settings boxes, wasting horizontal MacBook real estate while forcing endless vertical scrolling.
   - `NavBar` uses iOS mobile `large-title` collapse animations, and `Plan` / `Practice` / `Notes` use mobile full-page `RouteView` push stacks (`Stages -> Stage -> Session`) instead of desktop Master/Detail split panes.
   - Entering `Study` (`app/src/main.jsx` line 67) destroys the app shell and removes the sidebar completely.
2. **Competing Dual CSS Systems & Broken Variables:**
   - Legacy classes (`.btn`, `.card`, `.seg`, `.field` in `base.css`) coexist with newer classes (`.btn-ui`, `.ui-card`, `.segmented`, `.list-section` in `components.css`).
   - **11 undefined CSS custom properties** are referenced across stylesheets without definitions in `tokens.css`: `--hair`, `--r-md`, `--r-sm`, `--muted`, `--ink`, `--font-sans`, `--w`, `--drag`, `--st-col`, `--gloss-col`, `--pin`.
3. **Heavy Frosted-Glass & Gradient Fatigue:**
   - Radial teal/blue background gradients (`--bg-canvas`) and `backdrop-filter: blur(...)` on every card, button, badge, and input reduce text contrast and create visual haze during 3–4 hour study blocks.
4. **Severe Visual Noise on Lists & Cards:**
   - Every session row in `Plan.jsx` renders up to 6 competing widgets simultaneously (number badge, title, date, `Current` pill, `▶ video` pill, `Source` pill, mini `ProblemBar`, chevron).
   - Every `ProblemCard` in `Problems.jsx` embeds a full multi-button `AiPromptCard` inline, repeating chunky boxes down the page.
   - `Practice.jsx` stacks 7 distinct tools ( KPI ring, FSRS queue, weak patterns, drills, problem log, Code Studio entry, System Lab entry, Interview/Stories entry) into one long page.
5. **Broken `Study` & Reader Ergonomics + Bidi Glitches:**
   - On non-PDF steps (`Learn`, `Solve`, `Recall`), `SidePanel` switches to `position: fixed` (`floating`), hovering *over* lesson text and problems instead of docking cleanly.
   - Clicking `Open in editor` on a problem kicks the user out of `Study` into `#/practice/code/...`.
   - PDF reader toolbar (`Viewer.jsx`) clips right-edge controls (`Done` clipped to `"Do"`).
   - Pure-English technical titles containing colons or operators (e.g., `First C++ Program: cout, cin & Variables`) visually invert segment order under `dir="rtl"`.

---

## 2. Core Design Decisions (Settled Architecture)

| Dimension | Decision |
| :--- | :--- |
| **Target Form Factor** | **100% macOS / Desktop-Only** (`100dvh` fixed window frame, resizable split panes, keyboard shortcuts). Strip iOS mobile bottom tab bars, mobile bottom sheets (`StudySheet`), and iOS scrolling large-title headers. |
| **Aesthetic & Surfaces** | **Warm Editorial Paper & Ink (Bear / Craft + Xcode Split Discipline)**. Vibrancy (`backdrop-filter`) is restricted **exclusively** to the outer Left Sidebar and `Cmd+K` Command Palette. All content panes are **100% solid, opaque, high-contrast warm surfaces** with zero background radial gradients. |
| **Geometry & Borders** | Tight native macOS radii (`6px` controls/buttons/inputs, `8px` cards/cells, `12px` modals/palettes) + crisp `1px` hairline dividers separating docked panes and Bento cells. No heavy drop shadows on inline cards. |
| **Information Density** | **Strict Progressive Disclosure**. List rows are quiet single-line `36–40px` items (`[Status] [Title] ··· [Muted Date/Count]`) with **zero** colorful pill/progress-bar spam. Rich details (sources, videos, problems, outcomes, mastery gates) appear in the **Docked Right Inspector**. |
| **Navigation & IA** | Persistent collapsible Left Sidebar (`Cmd+B`) split into **2 clean groups** (`Daily` + `Labs & Career`), unbundling the overcrowded `Practice` screen into dedicated single-purpose workspaces, paired with a global **`Cmd+K` Command Palette**. |
| **Today Screen** | **Editorial Bento Grid with Heatmap** — structured hairline-divided 12-column Bento layout keeping Today's Focus Session, Saturday Career Task, Weekly Job-Search Tracker, Stats, and the 12-Week Heatmap visible in one calm, non-scrolling (or minimal-scroll) desktop view. |
| **Plan Screen** | **Visual Gantt Timeline First + Split Calendar** — horizontal week-by-week visual Gantt chart across blocks (`A1..F`), buffers (`B1..B14`), and the parallel `Career Track` swimlane (`C1..C19`), opening week/block sessions and details in a docked right drawer/inspector. |
| **Study Workspace** | **Xcode-Style Docked Split Workspace + Zen Toggle** — unified `44px` top toolbar, main canvas (with optional **inline split Code Studio editor** so problem coding never leaves the session), and a **Docked Resizable Right Inspector** (`Notes | AI Coach | Mentor`) that never floats over content. |
| **Typography & Bidi** | Apple `SF Pro` (UI/body) + `New York` editorial serif (major headings/lesson titles) + `IBM Plex Sans Arabic` (Arabic UI/notes) + `JetBrains Mono` (`tabular-nums`, code/slugs/timers). All pure-Latin technical titles wrapped in `<bdi dir="ltr">` / `.tech-title` to prevent RTL colon/operator flipping. |

---

## 3. Design System & Token Specification (`app/src/ui/tokens.css`)

Replace all legacy/competing variables with one authoritative token set (plus temporary aliases for `--hair`, `--ink`, `--muted`, `--r-md`, `--r-sm` during migration until all CSS files are unified):

### 3.1 Color Palette — Warm Editorial Paper & Ink

| Token | Light Mode (Warm Paper) | Dark Mode (Warm Obsidian Ink) | Purpose |
| :--- | :--- | :--- | :--- |
| `--bg-app` | `#F3F1EC` | `#121110` | Window base behind sidebar |
| `--bg-sidebar` | `rgba(242, 239, 233, 0.82)` | `rgba(22, 21, 20, 0.84)` | Left sidebar (only translucent surface) |
| `--bg-canvas` | `#FAF9F6` | `#171615` | Primary reading & workspace pane (solid) |
| `--bg-panel` | `#FFFFFF` | `#1E1D1B` | Bento cells, inspector pane, active cards |
| `--bg-subtle` | `#F2EFE9` | `#252321` | Quiet hover fills, code blocks, segmented tracks |
| `--bg-active` | `#EAE6DF` | `#2E2B28` | Selected list row / active sidebar item |
| `--ink-1` | `#1C1A17` | `#EDEBE6` | Primary text & headings |
| `--ink-2` | `#5C574F` | `#A39E95` | Secondary metadata & descriptions |
| `--ink-3` | `#8C867C` | `#736E66` | Muted dates, fractions, placeholders |
| `--border` | `rgba(28, 26, 23, 0.09)` | `rgba(255, 248, 236, 0.08)` | `1px` pane & Bento hairline dividers |
| `--border-strong` | `rgba(28, 26, 23, 0.18)` | `rgba(255, 248, 236, 0.16)` | Input focus / active control outline |
| `--accent` | `#B85A3A` | `#D97757` | Single calm terracotta/umber primary CTA & active accent |
| `--accent-hover` | `#9E4B2F` | `#E3886A` | Primary CTA hover |
| `--accent-soft` | `rgba(184, 90, 58, 0.11)` | `rgba(217, 119, 87, 0.15)` | Subtle selection tint & heatmap steps |
| `--ok` | `#2E6F4E` | `#56B886` | Completed checkmark / mastery passed |
| `--warn` | `#9A6318` | `#E0A346` | Overdue career task / buffer reminder |
| `--danger` | `#B83830` | `#E5645C` | Destructive action / failed attempt |

### 3.2 Typography, Radii & Spacing Scale

```css
:root {
  /* Native macOS Editorial Type Stack */
  --font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "IBM Plex Sans Arabic", system-ui, sans-serif;
  --font-serif: ui-serif, "New York", "Iowan Old Style", Georgia, "IBM Plex Sans Arabic", serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;

  /* Tight Desktop Type Scale */
  --text-xs: 11.5px;   /* Kicker, keyboard shortcut, axis label */
  --text-sm: 12.5px;   /* Sidebar item, toolbar control, secondary meta */
  --text-base: 14px;   /* List rows, UI body, inspector copy */
  --text-read: 15.5px; /* Long-form lesson & note reading (line-height 1.75) */
  --text-lg: 18px;     /* Section / Inspector title */
  --text-xl: 23px;     /* Editorial serif Hero / Lesson title */

  /* Crisp macOS Radii (NO 22px+ bubbles) */
  --r-xs: 4px;
  --r-sm: 6px;   /* Buttons, inputs, badges, segmented items */
  --r-md: 8px;   /* Bento cells, problem cards, code blocks */
  --r-lg: 12px;  /* Modals, Command Palette */

  /* Layout Chrome Dimensions */
  --sidebar-w: 228px;
  --toolbar-h: 44px;
  --inspector-w: 368px;
  --row-h: 36px;
}
```

### 3.3 Bidi Technical Title Rule (`<TechTitle />`)
Create a shared helper in `app/src/ui/components.jsx`:
- Whenever a string starts with Latin characters or contains technical delimiters (`C++`, `::`, `->`, `SQL`, `DDIA`, `LLD`, colons with English words), wrap the entire title in `<bdi dir="ltr" class="tech-title">...</bdi>` instead of splitting around `:` so `First C++ Program: cout, cin & Variables` **never** renders as `cout, cin & Variables :First C++ Program` in Arabic mode.

---

## 4. Global App Shell & Information Architecture

```mermaid
flowchart LR
  subgraph Window["100dvh Fixed macOS Window (overflow: hidden)"]
    SB["Left Sidebar (228px)\nCollapsible via Cmd+B\nSubtle macOS Vibrancy"]
    subgraph Workspace["Active Workspace (flex: 1, display: flex, flex-direction: column)"]
      TB["Unified 44px Top Toolbar\nBreadcrumbs / View Switcher / Timer / Inspector Toggle"]
      subgraph Split["Docked Split Panes (flex: 1, min-height: 0)"]
        MAIN["Primary Content Pane (flex: 1, solid #FAF9F6 / #171615)\nIndependent Scroll"]
        INSP["Docked Resizable Right Inspector (340-440px)\nCollapsible to 0px · Never Floats Over Text"]
      end
    end
  end
  CMDK["Cmd+K Command Palette Overlay\nJump to Session, Problem, Note, Tool, or Lang/Theme"]
```

### 4.1 Unbundled Sidebar Structure (`228px`, collapsible with `Cmd+B`)
- **Top Header (`44px`):** App mark + `Search… (⌘K)` trigger pill + Collapse Sidebar icon button.
- **Section 1 — `DAILY`:**
  1. `Today` (`⌘1`) — Editorial Bento Grid + Heatmap
  2. `Plan` (`⌘2`) — Visual Gantt Timeline & Calendar
  3. `Study` (`⌘3`) — Active/Last Study Session Workspace *(persistent item so returning to the open session is 1 click)*
  4. `Notes` (`⌘4`) — Bear 3-Pane Notebook
- **Section 2 — `LABS & CAREER` (Unbundled from `Practice`):**
  5. `Reviews & Drills` (`⌘5`) — FSRS Due Queue *(with quiet numeric count if > 0)*, Weak Patterns, Interleaved Drill, Problem Log
  6. `Code Studio` (`⌘6`) — Standalone C++/Python Sandbox & Visualizer
  7. `System Lab` (`⌘7`) — Distributed Systems Simulator & Scale Ladder
  8. `Career & Stories` (`⌘8`) — 19 Saturday Career Tasks, Weekly Job-Search Tracker, Target Companies, STAR Story Bank, AI Mock Interviewer
- **Bottom Footer:**
  - Compact running timer status (if active outside `Study`)
  - Single-row icon/text controls: `EN / ع` language toggle · Theme cycle (`Auto/Light/Dark`) · Sync dot · `Settings (⌘,)` popover/modal.

### 4.2 URL / Hash Backwards Compatibility (`app/src/ui/routes.js`)
- Keep all existing hashes working (`#/today`, `#/plan`, `#/study/:day`, `#/notes/:day`, `#/practice`, `#/practice/code/:slug`, `#/practice/lab`, `#/practice/interview/:company`) so existing tests in `routes.test.js` and bookmarks continue to pass, mapping `#/practice` → `Reviews & Drills`, `#/practice/code` → `Code Studio`, `#/practice/lab` → `System Lab`, and `#/practice/interview` → `Career & Stories`.

---

## 5. Screen-by-Screen Blueprints

### 5.1 `Today` — Warm Editorial Bento Grid with Heatmap
Full-pane desktop grid (`max-width: 1320px`, `padding: 24px 32px`, `12-column CSS Grid`, `gap: 14px`):
- **Cell 1 — Today's Focus Session (Cols 1–8, Row 1):**
  - Small uppercase tracking kicker: `MONDAY, DEC 14 · BLOCK A1: C++ & STL · SESSION 1 OF 192`
  - Large `New York` serif heading: `First C++ Program: cout, cin & Variables`
  - Quiet 1-line goal in `--ink-2`.
  - Clean horizontal 3-step strip (`1. Read 90m` · `2. Solve 60m` · `3. Recall 30m`) with crisp checkboxes/completion dots.
  - **Single primary CTA button** (`--accent`): `Start Session →` (plus quiet text link `Preview in Plan`).
- **Cell 2 — This Week's Agenda & Career Track (Cols 9–12, Row 1):**
  - **Saturday Career Task:** Title (`Resume, GitHub & LinkedIn`), target date (`Sat, Jan 9`), subtle `Overdue` amber text indicator only when past due, and quiet `Open →` button.
  - **Due Reviews Row:** `Due FSRS Reviews` — tabular count (`0` or `3 due`) clicking straight to `Reviews & Drills`.
  - **Weekly Job-Search Checklist** *(auto-appears from `2027-04-03`, or toggleable preview)*: clean compact inline steppers for `Applications (0/10)`, `Mocks (0/1)`, `Follow-ups (0/1)`.
- **Cell 3 — 12-Week Activity Heatmap & Rhythm (Cols 1–8, Row 2):**
  - Clean header: `Study Consistency · Last 12 Weeks` + inline quiet metrics on the right (`Streak: 4d · Last 7d: 14h 20m · Solved: 12`).
  - Refined warm-ink/terracotta **Heatmap** (zero chunky card-inside-card nesting; cells use `3px` radius and 4 warm terracotta opacity steps).
- **Cell 4 — Stage & Horizon Snapshot (Cols 9–12, Row 2):**
  - Current stage progress (`C++: Language & Tooling · 0/32`), thin `3px` hairline progress bar, next up session title, and projected finish date (`Jul 25, 2027`).

---

### 5.2 `Plan` — Visual Gantt Timeline First + Docked Inspector
- **44px Unified Toolbar:**
  - View segmented control: `Gantt Timeline` (default) | `Calendar`
  - Quick filter input (`Filter sessions or sources…`)
  - `Jump to Current Week` button + `Optional Bank (138)` drawer toggle.
- **Mode A: Visual Gantt Timeline (`flex: 1` left/center + `380px` docked right inspector):**
  - **Top Sticky Week Header Axis:** Columns `W1` → `W33` with month groupings (`Dec '26`, `Jan '27`, …, `Jul '27`) and a subtle vertical `"Today"` hairline marker.
  - **Horizontal Swimlanes (1 row per Block / Track):**
    1. `A1 · C++ & STL` (`W1–W6`, 32 sessions)
    2. `A2 · Data Structures` (`W6–W11`, 29 sessions)
    3. `A3 · Algorithm Patterns` (`W12–W17`, 30 sessions)
    4. `B · Systems (Interview-Critical)` (`W17–W22`, 27 sessions)
    5. `C1 · Engineering Essentials` (`W22–W23`, 9 sessions)
    6. `C2 · OOP & Clean Design` (`W24–W25`, 9 sessions)
    7. `D · OS Concurrency & LLD` (`W25–W28`, 15 sessions)
    8. `E · Production Service & AI` (`W28–W31`, 17 sessions)
    9. `F · Systems (DDIA Deep Reading)` (`W31–W33`, 10 sessions)
    10. **Pinned Bottom Swimlane — `Parallel Career Track (Saturdays)`:** 19 distinct milestone nodes (`C1` Jan 9 → `C19` Jun 5), with a clear flag on `Apr 3: Applications Start` and `Interview Gate` at the end.
  - **Buffer Markers:** Subtle tick diamonds (`B1`..`B14`) at every 12-session boundary along the main bars.
  - **Interaction:** Each swimlane bar shows a clean fill proportional to completed sessions. Clicking any **Block bar** or **Week segment** or **Career node** populates the **Docked Right Inspector (`380px`)** with:
    - Quiet single-line session rows for that selection (`[✓/○] #35 Linked Lists: Singly Linked List ··· Jan 25`).
    - Selecting a session transitions the inspector smoothly (with a subtle `← Back to Block` breadcrumb inside the inspector) to show its Goal, Resources, Problems, Stage Mastery Gate, and `Open in Study →` button — **zero full-page reloads**.
- **Mode B: Split Calendar (`flex: 1` month grid + `380px` docked right inspector):**
  - Clean full-height 7-column desktop grid with crisp `1px` hairlines (no rounded box gap clutter between every cell — true macOS Calendar grid!).
  - Quiet single-line pills inside cells (`#12 Arrays`, `B1 Buffer`, `C1 Resume`).
  - Clicking any day or session pill displays all details & `Start Session` directly in the **Docked Right Inspector** (removing both the bottom detail card and the popup modal!).

---

### 5.3 `Study` — Xcode-Style Docked Split Workspace + Inline Code Split
- **44px Unified Top Toolbar (Never Wraps or Crushes Titles):**
  - **Left (`min-width: 0, flex: 1`):** Sidebar toggle (`⌘B`) · `<` `>` prev/next buttons · Session badge (`#1` / `C1` / `B1`) + `<TechTitle>` with clean ellipsis.
  - **Center (`flex: none`):** Compact segmented step switcher (`1. Read/Learn` · `2. Solve` · `3. Recall`) with subtle checkmarks.
  - **Right (`flex: none`):** Tabular timer pill (`▶ 90:00` / `⏸ 74:12`) · Split Code Editor toggle (`</>` `⌘J`) · Right Inspector toggle (`⌘⌥I`) · Zen Mode (`⌘⇧F`).
- **Center Main Pane (`flex: 1`, independent scroll):**
  - **`Read` (PDF):** Clean `40px` sub-toolbar with explicit flex priorities so `Page X/Y`, zoom, ink tools, and `Mark Read ✓` **never** clip at any desktop width. PDF pages sit on a warm neutral stage.
  - **`Learn` (v2 Lesson):** Centered `68ch` editorial sheet on `--bg-canvas` (`New York` title, clean section dividers instead of 6 nested cards, quiet resource rows, inline YouTube player toggle, single `Mark Learned & Continue →` button).
  - **`Solve` (Problems & Buffers):**
    - Clean quiet problem cards: Title + platform link + 1-line muted pattern text + `Start Timer` / `Code Inline (⌘J)` / `Copy AI Hint` / `Copy AI Review` compact toolbar actions (no giant repeated AI prompt textareas stacked under every problem!).
    - **Inline Docked Code Split (`⌘J`):** Opens Code Studio (`C++ / Python` editor + test runner) as a horizontal 50/50 split right alongside the problem list/statement inside `Study` — no screen exit!
    - Due FSRS reviews (if any) appear in a collapsed single-line disclosure (`🔁 1 review due today —Two Sum`) at the bottom so Day 1 never looks hijacked by old retries.
  - **`Recall`:** Clean closed-book question prompts with self-grade buttons + stage gate checklist when present.
- **Docked Resizable Right Inspector (`360px` default, `280px–520px` drag handle, `0px` when closed — NEVER `position: fixed` floating over content!):**
  - Top segmented header: `Notes` | `AI Coach` | `Mentor`
  - **`Notes` tab:** Live Markdown note editor for the current day (plus PDF focus points on v1 days).
  - **`AI Coach` tab:** Houses the context-aware **Copy & Go to AI** prompts (`Step 1: Concept Micro-Quiz`, `Problem Hint (30m+)`, `Senior Code Review`, `Step 2: Red-Team Critic`, `Step 3: 5 Closed-Book Trap Questions`) in one calm, dedicated place with 1-click Copy, editable preview, and non-blocking `Done` check!
  - **`Mentor` tab:** Live Gemini page/problem mentor chat with the 5-step hint ladder.

---

### 5.4 `Notes` — Bear 3-Pane Editorial Notebook
- **Col 1 (`190px`, `--bg-subtle`):** Filter rail — `All Notes`, `With Content`, `Career Track`, and Stages (`1. C++` … `8. Production`).
- **Col 2 (`270px`, `--bg-panel`):** Search bar + quiet single-line session note list (`Title`, word count, short 1-line snippet) + `Export PDF` button.
- **Col 3 (`flex: 1`, `--bg-canvas`):** Distraction-free `68ch` Bear-style Markdown editor with `New York` title, `JetBrains Mono` code blocks, and subtle bottom status bar (`words · autosaved`).

---

### 5.5 Unbundled `Labs & Career` Workspaces
1. **`Reviews & Drills`:** 2-pane split — Left (`flex: 1`): Today's FSRS Review Queue + 1-click Pattern Drill / Weekly Mix; Right (`340px`): Weakest Patterns bar breakdown + quick external Problem Log form & history (with easy 1-click delete for stray entries like old `Two Sum` logs).
2. **`Code Studio`:** Existing full IDE layout restyled to Warm Paper / Warm Obsidian tokens (`1px` borders, `JetBrains Mono`, zero blurry glass).
3. **`System Lab`:** Full-bleed architecture canvas + docked right properties/critique inspector.
4. **`Career & Stories`:** 2-pane Master/Detail — Left nav switches cleanly between `19 Saturday Career Tasks`, `Weekly Application Tracker`, `Target Companies`, `STAR Story Bank`, and `AI Mock Interviewer`; Right pane renders the selected workspace cleanly.

---

## 6. Phased Implementation Plan (Zero Regressions)

> **Immutable Guardrails Across All Phases:**
> - **Do NOT** change any `day` number, lesson `id`, `state` schema key, `localStorage` key (`rehlti-v6-local`), FSRS math, or schedule calculation in `app/src/data/plan.js` and `app/src/game/*.js`.
> - Run `rtk npm --prefix app test && rtk npm --prefix app run build` at the end of **every** phase; all 598+ unit tests must pass before moving to the next phase.

### Phase 1: Unified Warm Paper & Ink Token System + Typography & Bidi Foundation
- **Files:** `app/src/ui/tokens.css`, `app/src/ui/base.css`, `app/src/ui/components.css`, `app/src/ui/components.jsx`, `app/src/lib/bidi.js`
- **Work:**
  - Replace Liquid Glass tokens & radial background gradients with the **Warm Editorial Paper & Ink** palette (`#FAF9F6` / `#171615`), `6px–8px` radii, and `1px` hairlines.
  - Define Apple `SF Pro` + `New York` serif + `IBM Plex Sans Arabic` + `JetBrains Mono` stacks.
  - Map and eliminate all 11 undefined CSS variables (`--hair`, `--r-md`, `--r-sm`, `--muted`, `--ink`, `--font-sans`, etc.) and unify `.btn` / `.btn-ui` and `.card` / `.ui-card` onto the same visual styling.
  - Implement `<TechTitle>` / LTR bidi isolation for technical titles so colons and C++ symbols never flip in Arabic mode.

### Phase 2: Desktop macOS App Shell, Unbundled Sidebar & `Cmd+K` Command Palette
- **Files:** `app/src/main.jsx`, `app/src/ui/components.jsx`, `app/src/ui/components.css`, `app/src/ui/routes.js`, `[NEW] app/src/ui/CommandPalette.jsx`, `[NEW] app/src/ui/command-palette.css`
- **Work:**
  - Convert `.app` into a persistent `100dvh` fixed macOS desktop shell (`overflow: hidden`) where `Study` stays inside the shell instead of ripping out the sidebar.
  - Upgrade `Sidebar` into the collapsible (`Cmd+B`) 2-group macOS rail (`Daily`: Today, Plan, Study, Notes | `Labs & Career`: Reviews & Drills, Code Studio, System Lab, Career & Stories) with subtle vibrancy and compact footer controls.
  - Remove mobile `TabBar` and iOS `large-title` collapse chrome from the desktop layout.
  - Build `Cmd+K` Command Palette searching all sessions, problems, notes, tools, and theme/language actions.

### Phase 3: `Study` Docked Split Workspace, Inline Code Split & Reader Toolbar Fix
- **Files:** `app/src/screens/Study.jsx`, `app/src/study/SidePanel.jsx`, `app/src/study/Problems.jsx`, `app/src/study/AiPromptCard.jsx`, `app/src/study/Viewer.jsx`, `app/src/ui/study.css`, `app/src/ui/viewer.css`
- **Work:**
  - Build the `44px` unified `StudyBar` that never wraps or crushes session titles.
  - Convert `SidePanel` into a true **Docked Resizable Right Inspector** (`Notes | AI Coach | Mentor`) across *all* steps (`Read`, `Learn`, `Solve`, `Recall`) — completely removing `floating` overlap and mobile `StudySheet`.
  - Consolidate repeated inline `AiPromptCard` boxes into the `AI Coach` inspector tab + compact 1-click copy buttons on problem rows.
  - Add inline docked `Code Studio` split (`Cmd+J`) inside `SolveStep`, collapse `Due for review today` into a quiet expandable bar, and fix `Viewer.jsx` toolbar clipping.

### Phase 4: `Today` Editorial Bento Grid with Heatmap
- **Files:** `app/src/screens/Today.jsx`, `app/src/ui/Heatmap.jsx`, `app/src/ui/today.css`, `app/src/ui/heatmap.css`
- **Work:**
  - Replace the vertical mobile card stack with the 12-column **Editorial Bento Grid** (Cell 1: Today's Focus Session with `New York` serif title & 3-step strip; Cell 2: Saturday Career Task + Due Reviews + Weekly Job-Search tracker; Cell 3: Warm terracotta 12-Week Heatmap + inline consistency stats; Cell 4: Stage & finish horizon).

### Phase 5: `Plan` Visual Gantt Timeline & Split Calendar
- **Files:** `app/src/screens/Plan.jsx`, `app/src/game/views.js`, `[NEW] app/src/screens/PlanGantt.jsx`, `app/src/ui/plan.css`
- **Work:**
  - Build `PlanGantt.jsx`: horizontal week-axis (`W1–W33`) Gantt chart with swimlanes for Blocks `A1..F`, buffer markers `B1..B14`, `"Today"` vertical line, and the pinned `Parallel Career Track` Saturday swimlane.
  - Replace the 3-level mobile push stack (`Plan -> Stage -> Session`) and Calendar popup modal with a single **Docked Right Inspector (`380px`)** shared by both Gantt Timeline and Split Calendar views.
  - Strip all badge/progress-bar spam from session rows (quiet single-line rows only).

### Phase 6: `Notes` Bear 3-Pane Workspace & Unbundled `Labs & Career` Polish
- **Files:** `app/src/screens/Notes.jsx`, `app/src/screens/Practice.jsx`, `app/src/screens/Interview.jsx`, `app/src/ui/notes.css`, `app/src/ui/practice.css`, `app/src/ui/interview.css`
- **Work:**
  - Convert `Notes.jsx` from a push-page list into a persistent Bear 3-pane workspace (`Filter Rail | Quiet Notes List | Editorial Markdown Editor`).
  - Split `Practice.jsx` cleanly into `Reviews & Drills` (2-pane queue + weak patterns/log) and `Career & Stories` (Master/Detail for Saturday Career Track, Companies, Story Bank, and Mock Interviewer).
  - Final sweep to remove dead mobile CSS, verify zero undefined CSS variables, run full `vitest` + `vite build`, and perform visual verification in EN & AR (Light & Dark) on macOS desktop viewports.
