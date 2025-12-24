# Research: Frontend Reorganization Analysis

## Project Structure Analysis

### Current State
- The project is a Docusaurus-based textbook application for Physical AI & Humanoid Robotics
- It already has both `frontend/` and `backend/` directories
- The `frontend/` directory appears to contain the Docusaurus application
- The `src/` directory at the root level may contain additional frontend components
- Need to determine which files/folders are frontend-related and should be in the frontend directory

### Technology Stack Identified
- **Framework**: Docusaurus v3 (React-based documentation site)
- **Language**: JavaScript/TypeScript
- **Package Manager**: npm (package.json and package-lock.json present)
- **Frontend Components**: React components, CSS, documentation files
- **Backend**: FastAPI (Python-based), with RAG services and OpenAI integration

### Files to Move Analysis
Based on the project structure and the goal of centralizing frontend files:

**Already in correct location:**
- `frontend/` directory - contains the main Docusaurus application with its own `src/` subdirectory

**Root-level files to preserve:**
- `package.json` - root package file for the entire project
- `package-lock.json` - npm lock file
- `docusaurus.config.js` - main Docusaurus configuration (likely needs to reference new structure)
- `README.md` - project documentation
- `.gitignore`, `.env`, etc. - configuration files
- `backend/` directory - should remain at root

**Root-level files to move:**
- `src/` directory - contains additional source files (components, css, pages, theme, etc.) that should be consolidated with frontend/src/
- This root-level `src/` directory contains: components, css, pages, theme, and various other frontend-related directories

### Potential Issues to Address
1. The `docusaurus.config.js` file may need updates to reference new file paths after reorganization
2. Any import paths in the code may need to be updated
3. The project already has a `frontend/` directory, but there's a duplicate structure in the root-level `src/` directory that needs to be consolidated
4. Build scripts may need updates to reflect new structure
5. Need to merge the contents of root `src/` with `frontend/src/`, handling potential conflicts

### Recommended Approach
1. First, analyze the contents of the current `frontend/` directory and `src/` directory
2. Determine if `src/` contains files that should be merged into `frontend/src/`
3. Update configuration files as needed
4. Test the application after changes