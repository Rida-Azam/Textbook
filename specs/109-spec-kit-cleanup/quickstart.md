# Quickstart Guide: Frontend Reorganization

## Overview
This guide provides a quick overview of the frontend reorganization process and how to verify the changes.

## Prerequisites
- Node.js v18+ installed
- npm package manager
- Git (for version control)

## Steps to Execute Reorganization

### 1. Backup Current State
```bash
# Create a backup of the current directory structure
cp -r . ../project-backup-$(date +%Y%m%d)
```

### 2. Analyze Current Structure
```bash
# Check current directory structure
ls -la
ls -la src/
ls -la frontend/src/
```

### 3. Execute Reorganization
```bash
# Move files from root src/ to frontend/src/ (with conflict resolution)
# First, check for conflicts between root/src/ and frontend/src/
diff -rq src/ frontend/src/ || echo "Differences found - need to merge carefully"

# Create backup of frontend/src before merge
cp -r frontend/src/ frontend/src.backup/

# Merge root/src/ into frontend/src/ - this is the main reorganization step
rsync -av --ignore-existing src/ frontend/src/

# Verify the merge
ls -la frontend/src/
```

### 4. Update Configuration Files
```bash
# Check if docusaurus.config.js needs path updates
grep -r "src/" docusaurus.config.js

# Update any import paths in the configuration if necessary
# This may require manual editing based on the actual content
```

### 5. Install Dependencies and Test
```bash
# Navigate to frontend directory
cd frontend/

# Install dependencies
npm install

# Run development server to test
npm start
```

## Verification Steps

### 1. Directory Structure Verification
```bash
# Confirm the new structure
find frontend/src/ -maxdepth 2 -type d
```

### 2. Application Functionality Test
- Start the development server: `npm start` in the frontend directory
- Visit `http://localhost:3000` in your browser
- Verify all pages load correctly
- Test navigation between pages
- Verify RAG chatbot functionality (if applicable)

### 3. Build Verification
```bash
# Test the build process
npm run build
```

## Rollback Plan
If issues occur:
```bash
# Restore from backup
cp -r ../project-backup-YYYYMMDD/* ./
# Or restore just the frontend/src from backup
cp -r frontend/src.backup/* frontend/src/
```

## Common Issues and Solutions

### Import Path Issues
- If components fail to load, check for import path issues
- Update import statements from `src/` to `@theme` or relative paths as appropriate for Docusaurus

### Docusaurus Configuration Issues
- Update `docusaurus.config.js` if it references the old `src/` directory directly
- Common paths to check: custom components, theme overrides, static directories

### Missing Components
- Verify that all components from the original `src/` directory were moved to `frontend/src/`
- Check for any custom components that may have been missed