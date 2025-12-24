# Data Model: Frontend Reorganization

## Overview
This document describes the data model for the frontend reorganization task. Since this is primarily a file structure reorganization rather than a data model change, the focus is on the directory structure and file relationships.

## Key Entities

### Frontend Directory Structure
- **Entity**: FrontendProjectStructure
- **Description**: The organized directory structure for the frontend application
- **Attributes**:
  - rootDirectory: String (project root)
  - sourceDirectory: String (frontend/src/ after reorganization)
  - componentsDirectory: String (frontend/src/components/)
  - pagesDirectory: String (frontend/src/pages/)
  - themeDirectory: String (frontend/src/theme/)
  - cssDirectory: String (frontend/src/css/)
  - configFiles: Array (docusaurus.config.js, package.json, etc.)

### File Relationships
- **Entity**: FileRelationship
- **Description**: Mapping of files before and after reorganization
- **Attributes**:
  - originalPath: String (path before reorganization)
  - newPath: String (path after reorganization)
  - type: Enum (component, page, css, theme, config)
  - dependencies: Array (files that depend on this file)

### Configuration Mapping
- **Entity**: ConfigMapping
- **Description**: Configuration files that may need updates after reorganization
- **Attributes**:
  - configFile: String (docusaurus.config.js, package.json, etc.)
  - requiredUpdates: Array (paths that need to be updated in config)
  - status: Enum (pending, updated, verified)

## Directory Structure (After Reorganization)

```
project-root/
├── backend/                 # Backend services (unchanged)
├── frontend/                # Main frontend application
│   ├── src/                 # Source files (consolidated)
│   │   ├── components/      # React components
│   │   ├── pages/           # Docusaurus pages
│   │   ├── theme/           # Custom theme files
│   │   ├── css/             # CSS files
│   │   ├── context/         # React context providers
│   │   ├── types/           # TypeScript type definitions
│   │   └── utils/           # Utility functions
│   ├── docs/                # Documentation files
│   ├── static/              # Static assets
│   ├── package.json         # Frontend package configuration
│   ├── docusaurus.config.js # Docusaurus configuration
│   └── sidebars.js          # Sidebar navigation configuration
├── package.json             # Root package file (unchanged)
├── package-lock.json        # NPM lock file (unchanged)
├── README.md                # Project documentation (unchanged)
└── ...                      # Other root files (unchanged)
```

## Validation Rules

1. **Source Consolidation Rule**: All frontend source files must be consolidated in frontend/src/
2. **Dependency Integrity Rule**: All import paths must resolve correctly after reorganization
3. **Configuration Update Rule**: Configuration files must be updated to reflect new paths
4. **Functionality Preservation Rule**: All existing functionality must be preserved after reorganization

## State Transitions

- **Before Reorganization**: Multiple source directories exist (root/src/ and frontend/src/)
- **During Reorganization**: Files are moved and configurations are updated
- **After Reorganization**: Single consolidated frontend source directory exists with updated configurations
- **Verified State**: Application builds and runs correctly with new structure