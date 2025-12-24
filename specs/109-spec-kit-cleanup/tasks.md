# Implementation Tasks: Frontend Reorganization, Run & Cleanup

**Feature**: Frontend Reorganization, Run & Cleanup | **Branch**: `109-spec-kit-cleanup` | **Date**: 2025-12-25
**Spec**: specs/109-spec-kit-cleanup/spec.md | **Plan**: specs/109-spec-kit-cleanup/plan.md

## Dependencies

- **User Story 2 (P2)** must complete before User Story 1 (P1) begins
- **User Story 3 (P3)** requires User Story 1 (P1) to be completed first
- All user stories depend on Phase 1 (Setup) and Phase 2 (Foundational) tasks

## Parallel Execution Examples

- **Phase 1 & 2**: All setup tasks can run in parallel
- **User Story 1**: File consolidation tasks can run in parallel (components, css, pages, theme)
- **User Story 3**: Dependency installation and server testing can run after file consolidation is complete

---

## Phase 1: Setup (Project Initialization)

**Goal**: Prepare the project environment for reorganization tasks

- [x] T001 Create backup of current project structure to project-backup-YYYYMMDD directory
- [x] T002 [P] Document current directory structure with `find . -maxdepth 3 -type d | head -20`
- [x] T003 [P] Create detailed file inventory report using `find . -type f -not -path "./node_modules/*" -not -path "./.git/*" -not -path "./backend/*" -not -path "./frontend/*" > file_inventory_before.txt`
- [x] T004 [P] Verify current project status with `git status` and `npm ls --depth=0`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Goal**: Prepare foundational elements needed for all user stories

- [ ] T005 [P] Create consolidated frontend directory structure if not already present: `frontend/src/components`, `frontend/src/css`, `frontend/src/pages`, `frontend/src/theme`
- [ ] T006 [P] Analyze root-level src/ directory contents and create detailed mapping of files to be moved
- [ ] T007 [P] Identify potential conflicts between root/src/ and frontend/src/ directories
- [ ] T008 [P] Create file path mapping document for import path updates needed after consolidation

---

## Phase 3: User Story 1 - Organize Frontend Files (Priority: P1)

**Goal**: Move all frontend files into a dedicated /frontend/ directory to improve project structure and follow standard monorepo patterns

**Independent Test Criteria**: All frontend files have been moved to the /frontend/ directory and the application still builds and runs correctly from the new location

**Acceptance Scenarios**:
1. All frontend files from root src/ directory are moved to frontend/src/ while preserving functionality
2. Root-level files that are not frontend-specific remain in place

- [ ] T009 [P] [US1] Consolidate root/src/components/ into frontend/src/components/ using rsync to handle conflicts
- [ ] T010 [P] [US1] Consolidate root/src/css/ into frontend/src/css/ using rsync to handle conflicts
- [ ] T011 [P] [US1] Consolidate root/src/pages/ into frontend/src/pages/ using rsync to handle conflicts
- [ ] T012 [P] [US1] Consolidate root/src/theme/ into frontend/src/theme/ using rsync to handle conflicts
- [ ] T013 [P] [US1] Consolidate other root/src/ subdirectories (utils, types, etc.) into frontend/src/ using rsync to handle conflicts
- [ ] T014 [US1] Update import paths in consolidated files to reflect new directory structure
- [ ] T015 [US1] Verify that all frontend functionality is preserved after consolidation
- [ ] T016 [US1] Remove now-empty root/src/ directory after successful consolidation
- [ ] T017 [US1] Create post-consolidation directory structure report

---

## Phase 4: User Story 2 - Scan and Analyze Project Structure (Priority: P2)

**Goal**: Scan the entire project to identify all frontend files to ensure no files are missed during organization

**Independent Test Criteria**: A comprehensive scan report is generated showing all frontend files and detected tech stack

**Acceptance Scenarios**:
1. A comprehensive list of all frontend files and detected technologies is generated

- [ ] T018 [US2] Create comprehensive scan script to identify all frontend-related files (JavaScript, TypeScript, CSS, HTML, assets)
- [ ] T019 [US2] Execute scan of all frontend files recursively with `find . -type f -regex ".*\.\(js\|jsx\|ts\|tsx\|css\|scss\|sass\|html\|json\|md\|mdx\)$" -not -path "./node_modules/*" -not -path "./.git/*" -not -path "./backend/*"`
- [ ] T020 [US2] Generate detailed report of detected frontend technologies and frameworks
- [ ] T021 [US2] Compare pre- and post-organization file inventory to ensure no files were missed
- [ ] T022 [US2] Document any files that may require special handling during consolidation
- [ ] T023 [US2] Create comprehensive before/after directory structure comparison report

---

## Phase 5: User Story 3 - Dependency Check and Installation (Priority: P3)

**Goal**: Ensure dependencies are properly installed in the new frontend structure so the application continues to work correctly after reorganization

**Independent Test Criteria**: Dependency installation completes successfully in the frontend directory and the application builds successfully

**Acceptance Scenarios**:
1. All required packages install correctly and the application builds successfully in the new structure

- [ ] T024 [US3] Navigate to frontend directory and run `npm install` to install frontend dependencies
- [ ] T025 [US3] Run `npm audit fix` to address any dependency vulnerabilities
- [ ] T026 [US3] Execute build process with `npm run build` in frontend directory
- [ ] T027 [US3] Start development server with `npm start` in frontend directory
- [ ] T028 [US3] Verify application loads correctly at http://localhost:3000
- [ ] T029 [US3] Test navigation between pages to ensure all functionality works
- [ ] T030 [US3] Verify RAG chatbot functionality is preserved after reorganization
- [ ] T031 [US3] Run smoke tests to confirm application is working correctly

---

## Phase 6: Polish & Cross-Cutting Concerns

**Goal**: Final cleanup and validation of the reorganization process

- [ ] T032 Update docusaurus.config.js to reference new file paths if needed
- [ ] T033 Update any remaining configuration files that reference old paths
- [ ] T034 [P] Clean up temporary files and directories created during reorganization
- [ ] T035 [P] Identify and remove any duplicate or unused files
- [ ] T036 [P] Run final dependency audit and cleanup with `npm audit`
- [ ] T037 [P] Verify git status and prepare for commit with organized changes
- [ ] T038 Create comprehensive final report documenting the reorganization process and results
- [ ] T039 Update documentation to reflect new project structure

---

## Implementation Strategy

**MVP Scope**: Complete User Story 1 (file consolidation) as the minimum viable product, ensuring the application still functions after moving files to the frontend directory.

**Incremental Delivery**:
1. Complete Phase 1 & 2 setup tasks
2. Execute User Story 2 (scanning) to understand current state
3. Execute User Story 1 (consolidation) to move files
4. Execute User Story 3 (dependencies) to ensure functionality
5. Complete Phase 6 polish tasks