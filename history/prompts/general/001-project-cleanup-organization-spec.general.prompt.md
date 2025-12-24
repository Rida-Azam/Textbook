---
id: 001
title: Project Cleanup Organization Spec
stage: spec
date: 2025-12-25
surface: agent
model: claude-sonnet-4-5-20250929
feature: spec-kit-cleanup
branch: 109-spec-kit-cleanup
user: Claude Code User
command: /sp.specify
labels: [specification, organization, cleanup]
links:
  spec: specs/109-spec-kit-cleanup/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/109-spec-kit-cleanup/spec.md
 - specs/109-spec-kit-cleanup/checklists/requirements.md
tests:
 - specs/109-spec-kit-cleanup/checklists/requirements.md
---

## Prompt

# Project Cleanup & Organization Specification
version: 1.0
project_type: assumed full-stack web app (frontend + backend)
language: JavaScript / TypeScript
frameworks: auto-detect (React / Next.js / Vite / Vue / Angular / plain JS most likely)

## Phase 1 – Full Directory Scan & Analysis
action: scan_recursive
include:
  - **/*.js
  - **/*.jsx
  - **/*.ts
  - **/*.tsx
  - **/*.css
  - **/*.scss
  - **/*.sass
  - **/*.module.css
  - **/*.module.scss
  - **/*.html
  - **/*.json (only frontend-related)
  - **/*.{png,jpg,jpeg,svg,webp,gif,ico}
  - **/*.env* (frontend-only)
exclude:
  - node_modules/
  - .git/
  - dist/
  - build/
  - coverage/
  - .next/
  - .turbo/
  - packages/*/node_modules/

report:
  - list_all_detected_frontend_files
  - guess_tech_stack (framework, bundler, state management)
  - show_directory_tree before changes

## Phase 2 – Move All Frontend Files → /frontend/
create_folder: frontend  (if not exists)

move_patterns:
  # Common frontend root files
  - src/                      → frontend/src/
  - public/                   → frontend/public/
  - app/                      → frontend/app/          # Next.js app router
  - pages/                    → frontend/pages/        # Next.js pages router
  - components/               → frontend/src/components/
  - ui/                       → frontend/src/ui/
  - lib/                      → frontend/src/lib/       # only if appears frontend-only
  - hooks/                    → frontend/src/hooks/
  - styles/                   → frontend/src/styles/
  - assets/                   → frontend/src/assets/
  - images/                   → frontend/public/images/  or frontend/src/assets/images/
  - fonts/                    → frontend/public/fonts/
  - favicon.*                 → frontend/public/
  - index.html                → frontend/
  - *.css / *.scss            → frontend/src/styles/   (if not already in subfolder)
  - vite.config.*             → frontend/
  - next.config.*             → frontend/
  - postcss.config.*          → frontend/
  - tailwind.config.*         → frontend/
  - tsconfig.json             → frontend/              (if frontend-only)
  - .eslintrc*                → frontend/
  - .prettierrc*              → frontend/

keep_in_root:
  - package.json
  - package-lock.json / yarn.lock / pnpm-lock.yaml
  - .gitignore
  - .env
  - .env.local
  - .env.example
  - README.md
  - turbo.json / nx.json      (monorepo markers)
  - backend/                  (if exists)
  - server/
  - api/
  - scripts/

conflict_strategy: rename_with_number_suffix

log: moved_files_detailed (old → new path)

## Phase 3 – Dependency & Script Check
run_in: frontend/
commands:
  - npm install --legacy-peer-deps    (or yarn / pnpm if lockfile detected)
  - npm audit fix                     (optional – only if user confirms)

detect_scripts:
  - "dev"    → npm run dev
  - "start"  → npm run start
  - "build"  → npm run build

## Phase 4 – Run & Smoke Test
execute:
  command: npm run dev    (or detected dev script)
  timeout: 45s
  success_criteria:
    - listens on port 3000, 5173, 8080 or similar
    - no fatal errors in console
    - "ready" / "dev server running" message appears

capture:
  - console_output_first_20_lines
  - any_error_messages

## Phase 5 – Cleanup Unused / Dead Files
identify removable:
  - empty files (< 1 byte)
  - files with only comments / license header
  - *.bak / *.old / *.backup / ~*
  - Thumbs.db / .DS_Store
  - coverage/ (after run)
  - old build artifacts not in use
  - duplicate files (same content, different name/location)
  - files not imported/referenced anywhere (advanced – best effort)

before_delete:
  show_proposed_deletion_list
  ask_confirmation: true

delete:
  - confirmed files
  - remove_empty_directories after deletion

## Final Report
print:
  - final directory tree (frontend/ + root)
  - summary of moved files (count)
  - summary of deleted files (count + list)
  - dev server status (running / failed + reason)
  - detected tech stack
  - remaining root files

done_me

## Response snapshot

I have successfully created a specification for the project cleanup and organization task. Here's what was accomplished:

1. Identified the feature description about organizing and cleaning up a full-stack web application
2. Determined the appropriate branch name "spec-kit-cleanup"
3. Found that branch 109 already existed for this purpose
4. Created the specification file at specs/109-spec-kit-cleanup/spec.md
5. Created a quality checklist at specs/109-spec-kit-cleanup/checklists/requirements.md

The specification includes:
- User scenarios with priorities (P1-P3)
- Functional requirements (FR-001 to FR-008)
- Key entities definition
- Success criteria (SC-001 to SC-005)
- Edge cases consideration

The specification is ready for the planning phase and meets all quality criteria as validated by the checklist.

## Outcome

- ✅ Impact: Created comprehensive specification for project cleanup and organization
- 🧪 Tests: Validation checklist confirms spec quality
- 📁 Files: spec.md and requirements checklist created
- 🔁 Next prompts: Ready for /sp.plan to implement the cleanup process
- 🧠 Reflection: Specification provides clear roadmap for organizing frontend files into /frontend/ directory

## Evaluation notes (flywheel)

- Failure modes observed: PowerShell script couldn't execute due to missing pwsh environment
- Graders run and results (PASS/FAIL): PASS - Manual spec creation completed successfully
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Proceed with /sp.plan to implement the cleanup steps