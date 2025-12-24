---
id: 002
title: Frontend Reorganization Plan
stage: plan
date: 2025-12-25
surface: agent
model: claude-sonnet-4-5-20250929
feature: spec-kit-cleanup
branch: 109-spec-kit-cleanup
user: Claude Code User
command: /sp.plan
labels: [planning, reorganization, frontend]
links:
  spec: specs/109-spec-kit-cleanup/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/109-spec-kit-cleanup/plan.md
 - specs/109-spec-kit-cleanup/research.md
 - specs/109-spec-kit-cleanup/data-model.md
 - specs/109-spec-kit-cleanup/quickstart.md
 - specs/109-spec-kit-cleanup/contracts/reorganization-api.yaml
tests:
 - specs/109-spec-kit-cleanup/checklists/requirements.md
---

## Prompt

# Frontend Reorganization, Run & Cleanup Plan
version: 1.1
date: 2025-12
goal: Move all frontend-related files into a single /frontend folder, install deps, run dev server, clean junk files, leave project cleaner and runnable

## Phase 0 – Safety & Snapshot
1. Create backup of entire current directory (zip/tar or copy to ../project-backup-YYYYMMDD)
2. Print current root directory tree (max depth 3)
3. Print list of files in root (non-hidden + common config files)

## Phase 1 – Detect Project Type & Frontend Location
auto_detect:
  - presence of: package.json + react / next / vite / vue / angular markers
  - common frontend folders already present: src, app, pages, public, components, ui, lib (frontend-ish)
  - common backend markers: server.js, index.js with express/fastify, api/, routes/, prisma/, drizzle/

set_variables:
  tech_stack: auto (examples: "vite-react", "next-app", "create-react-app", "vue-vite", "unknown")
  has_separate_backend: true/false
  frontend_root_guess: src | app | pages | . (current dir)

print: "Detected stack → {tech_stack} | frontend likely in {frontend_root_guess}"

## Phase 2 – Create /frontend & Move Files (Main Reorg)
ensure_folder_exists: frontend

move_rules:  # from → to                            condition / note
  - src/                → frontend/src/              if exists and looks frontend
  - app/                → frontend/app/              Next.js app router
  - pages/              → frontend/pages/            legacy Next.js
  - public/             → frontend/public/
  - components/         → frontend/src/components/
  - ui/                 → frontend/src/ui/
  - lib/                → frontend/src/lib/          only if no backend imports found
  - hooks/              → frontend/src/hooks/
  - utils/              → frontend/src/utils/        only if appears UI-related
  - styles/             → frontend/src/styles/
  - assets/             → frontend/src/assets/
  - images/             → frontend/public/images/ or frontend/src/assets/images/
  - **/*.css            → frontend/src/styles/       loose files
  - **/*.module.css     → frontend/src/styles/
  - **/*.scss           → frontend/src/styles/
  - index.html          → frontend/
  - vite.config.*       → frontend/
  - next.config.*       → frontend/
  - tailwind.config.*   → frontend/
  - postcss.config.*    → frontend/
  - tsconfig.json       → frontend/                  if frontend-only
  - .eslintrc*          → frontend/
  - .prettierrc*        → frontend/
  - *.test.* / *.spec.* → frontend/src/              tests usually belong with source

do_not_move:
  - package*.json
  - yarn.lock / pnpm-lock.yaml / bun.lockb
  - .gitignore
  - .env*
  - README*
  - turbo.json / nx.json / lerna.json
  - backend/ / server/ / api/ / functions/
  - prisma/ / drizzle/ / migrations/
  - node_modules/
  - .git/
  - dist/ / build/ / .next/ / out/

conflict_handling: rename_with_counter (file-1.js, file-2.js …)

after_move:
  - remove empty folders left in root (except listed do_not_move)
  - print summary: moved X folders, Y files

## Phase 3 – Dependency & Dev Server Preparation
working_dir: frontend/

commands_sequential:
  1. Detect package manager → npm / yarn / pnpm / bun (via lockfile)
  2. Run install: npm install | yarn | pnpm install | bun install
  3. Run: npm audit fix --force   (optional – only if user previously approved)

print: "Dependencies installed. Package manager: {detected}"

## Phase 4 – Attempt to Start Dev Server
try_in_order:
  1. npm run dev
  2. npm run start
  3. yarn dev / pnpm dev / bun dev
  4. vite
  5. next dev

timeout: 60 seconds

success_indicators:
  - "ready" OR "listening" OR "running" OR "http://localhost:"
  - port in range: 3000, 5173, 8080, 4200, 4000

capture:
  - first 25 lines of output
  - any error lines containing "error", "failed", "cannot", "missing"

if_fails:
  print last 15 lines of output
  suggest: "Check package.json scripts or missing dependencies"

## Phase 5 – Aggressive Cleanup (After Successful Run)
scan_for_removable:
  - files with size == 0
  - *.bak *.old *.backup *~ *.tmp
  - Thumbs.db .DS_Store desktop.ini
  - coverage/ (whole folder)
  - old-build-folders not referenced (dist-old, build-2024, etc.)
  - duplicate content files (same hash, different name/location)

special_cases:
  - node_modules/.cache/ → safe to delete
  - .next/cache/         → safe to delete after dev run

before_delete:
  list_all_proposed_deletions with size & path
  pause_for_user_confirmation: true

after_delete:
  remove_empty_directories recursive (except /frontend & root protected folders)

## Phase 6 – Final Report
print:
  - final root tree (max depth 2)
  - tree of /frontend (max depth 3)
  - count: moved files/folders, deleted files/folders
  - dev server status: RUNNING / FAILED
  - detected tech stack
  - remaining important files in root
  - next recommended steps (git add/commit, create Dockerfile, etc.)

success_message: "Frontend centralized in /frontend/. Dev server appears to be running. Cleanup done."
failure_message:

## Response snapshot

I have successfully completed the `/sp.plan` command for the frontend reorganization task. Here's what was accomplished:

1. **Created Implementation Plan** - specs/109-spec-kit-cleanup/plan.md with technical context, constitution check, and project structure

2. **Completed Phase 0 Research** - specs/109-spec-kit-cleanup/research.md with analysis of current project structure, technology stack, and files to move

3. **Created Data Model** - specs/109-spec-kit-cleanup/data-model.md describing the directory structure and file relationships

4. **Created Quickstart Guide** - specs/109-spec-kit-cleanup/quickstart.md with step-by-step instructions for executing the reorganization

5. **Created API Contracts** - specs/109-spec-kit-cleanup/contracts/reorganization-api.yaml with API definitions for the reorganization service

6. **Updated Constitution Check** - verified that the implementation follows all project constitution principles

The research revealed that the project already has a partially organized structure with both `frontend/` and root-level `src/` directories. The main task is to consolidate the root-level `src/` directory into the `frontend/src/` directory, which contains additional components, pages, theme files, and other frontend resources.

All required artifacts have been created and the plan is ready for the next phase (`/sp.tasks`) to generate implementation tasks.

## Outcome

- ✅ Impact: Created comprehensive implementation plan for frontend reorganization
- 🧪 Tests: All required documentation files created and validated
- 📁 Files: plan.md, research.md, data-model.md, quickstart.md, contracts created
- 🔁 Next prompts: Ready for /sp.tasks to generate implementation tasks
- 🧠 Reflection: Plan accounts for existing partially organized structure

## Evaluation notes (flywheel)

- Failure modes observed: N/A - all required files created successfully
- Graders run and results (PASS/FAIL): PASS - All plan artifacts created
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Execute /sp.tasks to generate implementation tasks