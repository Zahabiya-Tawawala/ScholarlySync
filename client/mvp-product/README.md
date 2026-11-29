# ScholarlySync MVP client

This folder contains the React single-page app for ScholarlySync. It provides student and professor portals that share projects through Firebase Realtime Database.

For the product overview, technology summary, and project challenges, see the [repository README](../../README.md).

## Requirements

- Node.js and npm.
- A Firebase project with Realtime Database configured.

## Local development

From this directory:

```sh
npm install
npm run dev
```

Vite prints a local URL when the development server starts.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the production bundle in `dist/`. |
| `npm run preview` | Preview the production bundle locally. |
| `npm run lint` | Run ESLint across the client. |
| `npm run deploy` | Build and publish `dist/` with `gh-pages`. |

## Source structure

```text
src/
|-- App.jsx                 # App theme, shared Firebase project state, and routes
|-- main.jsx                # React entry point
|-- App.css
|-- index.css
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

## Firebase configuration

The Firebase app and Realtime Database connection are initialized in `src/firebase/firebase.js`. Configure that file with the Firebase web app settings and database URL for the environment you want to use.

The app reads and writes project records under the Realtime Database `projects` node. A project contains its brief fields (`title`, `course`, `description`, `requirements`, and `dueDate`) and may contain a `submission` record:

```text
projects/{projectId}/
  title
  course
  description
  requirements
  dueDate
  submission/
    fileName
    fileType
    fileSize
    fileData
    submittedAt
```

The student submission dialog accepts a non-empty file up to 2 MB. To keep this demo independent of authentication and Firebase Storage, the client stores the file as a data URL in Realtime Database. The professor project card displays its status and a download link. Submitting another file replaces the existing submission for that project.

Configure Realtime Database rules to allow the reads and writes needed by your environment. This prototype has no authentication, so it cannot identify students or isolate their submissions. Do not use the shared submission model or permissive demo rules for sensitive or production data.

## Main routes

- `/student/projects` — view and submit projects.
- `/professor/dashboard` — create projects and manage published project cards.
- `/professor/projects` — view published project cards.
- `/professor/assessment` — placeholder for future grading and feedback.

## Implementation notes

- `src/components/ProjectsContext.jsx` shares the live project list and CRUD actions across both portal views.
- `src/services/projectsService.js` normalizes Firebase project records and implements project CRUD and demo submissions.
- `src/components/ProjectAssessment.jsx` renders student project cards and the submit/replace dialog.
- `src/components/ProfessorProjectCard.jsx` shows professor actions and the current submission status/file.
- The old student card used a localhost API endpoint; the current student project flow uses the shared Firebase project list instead.

The assessment page is a placeholder; a dedicated progress-tracker page is not currently included. Some dashboard chart/profile content is sample data.
