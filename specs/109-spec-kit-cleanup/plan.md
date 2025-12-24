# Implementation Plan: Frontend Reorganization, Run & Cleanup

**Branch**: `109-spec-kit-cleanup` | **Date**: 2025-12-25 | **Spec**: specs/109-spec-kit-cleanup/spec.md
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Move all frontend-related files into a single /frontend folder, install dependencies, run dev server, clean junk files, and leave project cleaner and runnable. The approach involves detecting the current project structure, moving frontend files to the /frontend directory while preserving functionality, installing dependencies, starting the development server, and performing cleanup tasks.

## Technical Context

**Language/Version**: JavaScript/TypeScript, Node.js v18+ (Docusaurus project)
**Primary Dependencies**: @docusaurus/core, React, Node.js package manager (npm)
**Storage**: N/A (frontend only)
**Testing**: N/A (no automated tests specified in feature)
**Target Platform**: Web application running on localhost
**Project Type**: Web application (Docusaurus documentation site with RAG chatbot)
**Performance Goals**: Development server starts and serves content within 60 seconds
**Constraints**: Must preserve existing functionality after reorganization, maintain all existing features including RAG chatbot integration
**Scale/Scope**: Single Docusaurus-based textbook application with 15 chapters

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The implementation follows the project constitution principles:

**I. Accuracy through Primary Source Verification**: The reorganization maintains all existing content and functionality without loss of information.

**II. Clarity for Technical Audience**: The reorganization improves project structure clarity by following standard monorepo patterns, making it easier for developers to understand the codebase.

**III. Reproducibility and Open Access**: The reorganization maintains all open-source tooling and reproducible build processes using Docusaurus and npm.

**IV. Practical Relevance for Real Systems**: The reorganization preserves all existing functionality for the Physical AI & Humanoid Robotics textbook, including RAG chatbot integration.

**V. Pedagogical Effectiveness**: The reorganization improves maintainability without affecting the educational content or user experience.

**VI. Interactive and Multilingual Accessibility**: The reorganization preserves all interactive features including AI-native features, multilingual support, and RAG chatbot functionality.

The implementation complies with the Additional Constraints:
- Maintains Docusaurus v3 + MDX technology stack
- Preserves GitHub Pages deployment capability
- Maintains all interactive features (live_code_blocks, interactive_quizzes, etc.)
- Preserves RAG functionality with Qdrant Cloud
- Maintains Better Auth for authentication

## Project Structure

### Documentation (this feature)

```text
specs/109-spec-kit-cleanup/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── app/
│   ├── main.py
│   ├── routers/
│   ├── services/
│   └── agents/
└── requirements.txt

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── theme/
│   └── css/
├── docs/
├── static/
├── docusaurus.config.js
├── package.json
├── sidebars.js
└── .env

src/                     # Current location of frontend source files (to be moved)
├── components/
├── css/
└── theme/

package.json
package-lock.json
README.md
docusaurus.config.js
.gitignore
```

**Structure Decision**: The project will be reorganized from a mixed structure to a clear separation between frontend and backend. All current frontend files in the root directory will be moved to the /frontend/ directory, while backend files remain in /backend/. This follows standard monorepo patterns and improves project maintainability.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [N/A] | [No violations detected] | [Constitution followed properly] |