# ScholarlySync

ScholarlySync is a web app prototype for sharing course projects between professors and students. Professors publish project briefs in the professor portal; students view the same Firebase-backed projects and can submit a file. Professors can see the submission status and download or replace the submitted file from the project card.

This repository currently contains the client-side MVP. It does not include a separate Node/Express API, MySQL database, or authentication system.

## Features

### Professor portal

- Create, edit, and delete project briefs.
- Add a course, description, requirements, and optional due date.
- See a live list of published projects.
- Check whether a project has a demo submission and download its file.

### Student portal

- View projects published by professors.
- Submit a file from a dialog that requires a selected file before submission.
- Replace a submitted file if the wrong file was selected.
- See the current submission status on each project card.

### Shared project data

Both portals use Firebase Realtime Database through a shared project context and service layer. Project changes and submission updates appear in both views through a real-time subscription.

## Project structure

```text
ScholarlySync/
|-- README.md
`-- client/
    `-- mvp-product/
        |-- README.md
        |-- package.json
        |-- package-lock.json
        |-- index.html
        |-- vite.config.js
        |-- vercel.json
        |-- eslint.config.js
        |-- tailwind.config.js
        |-- public/
        |   `-- vite.svg
        `-- src/
            |-- App.jsx
            |-- App.css
            |-- index.css
            |-- main.jsx
            |-- assets/
            |   `-- react.svg
            |-- components/
            |   |-- Dashboard.jsx
            |   |-- Layout.jsx
            |   |-- Navbar.jsx
            |   |-- Sidebar.jsx
            |   |-- ProjectsContext.jsx
            |   |-- ProjectAssessment.jsx
            |   |-- StudentAssessment.jsx
            |   |-- ProfessorDashboard.jsx
            |   |-- ProfessorProjects.jsx
            |   |-- ProfessorProjectCard.jsx
            |   |-- ProfessorLayout.jsx
            |   `-- ProfessorAssessment.jsx
            |-- firebase/
            |   `-- firebase.js
            `-- services/
                `-- projectsService.js
```

Generated folders such as `node_modules/` and `dist/`, and local configuration files, are intentionally omitted.

### What the folders contain

| Folder | What it stores |
| --- | --- |
| `client/` | The frontend application. |
| `client/mvp-product/` | The React/Vite app, its npm dependencies and scripts, and deployment/build configuration. |
| `client/mvp-product/public/` | Static files served directly by Vite, such as the site icon. |
| `client/mvp-product/src/` | The app's React code, styles, Firebase setup, and project services. |
| `client/mvp-product/src/assets/` | Images and other assets imported by the app. |
| `client/mvp-product/src/components/` | Student and professor pages, navigation, layouts, project cards, and shared project context. |
| `client/mvp-product/src/firebase/` | Firebase app and Realtime Database initialization. |
| `client/mvp-product/src/services/` | Firebase project operations, data normalization, and demo submission handling. |

## Technologies

- **React 18** for the user interface.
- **Vite 6** for local development and production builds.
- **React Router 7** for student and professor routes.
- **Firebase Realtime Database** for projects and demo submission records.
- **Material UI 6** and **Material UI X Charts** for components and charts.
- **Bootstrap 5** for the existing responsive styling dependency.
- **ESLint 9** for linting.

## Run locally

The app and its npm scripts are in [`client/mvp-product`](client/mvp-product/README.md):

```powershell
cd client/mvp-product
npm install
npm run dev
```

Set the Firebase web app configuration and Realtime Database URL in `client/mvp-product/src/firebase/firebase.js`. Configure Realtime Database rules for your intended environment before deployment.

## Problems encountered and solutions

1. **The student page was tied to a legacy card that called a localhost API.** That component expected `/api/projectCards` and a submission endpoint that are not part of the current Firebase-based MVP. Removing the stale import and rendering the Firebase project list in the student Projects view eliminated the broken default-export dependency and disconnected API calls.
2. **Professor and student project views needed to stay in sync.** Both portals now consume the same project list from `ProjectsContext`, backed by a Firebase Realtime Database subscription.
3. **The submission demo needed to work without student authentication or Firebase Storage setup.** The selected file is saved as a data URL in the project’s Realtime Database record. The demo limits files to 2 MB, and the professor card links to the stored file. A Firebase transaction updates only the submission field while preserving the project fields, and allows a student to replace the demo submission.

## Current limitations

- The no-auth demo stores one shared submission per project. It does not identify separate students or provide per-student submission records.
- Files are stored in Realtime Database and limited to 2 MB. This approach is for a small demo, not production-scale file storage.
- The assessment page is a placeholder; grading and feedback are not implemented. A dedicated progress-tracker page is not currently included.
- Some dashboard profile and chart data is static sample content.

For frontend-specific setup and scripts, see the [client README](client/mvp-product/README.md).
