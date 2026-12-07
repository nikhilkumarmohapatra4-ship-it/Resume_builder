# ResumeForge — Full-Stack Resume Builder Web Application

A full-stack Resume Builder web application built with **React**, **TypeScript**, **Tailwind CSS**, **Radix UI**, and **Node.js / Express** featuring real-time form handling, live multi-template preview, persistent backend storage, and server-side **PDFKit** vector PDF export.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Application Flow & Architecture](#application-flow--architecture)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Getting Started](#getting-started)
- [Scripts & Testing](#scripts--testing)
- [Configuration & Troubleshooting](#configuration--troubleshooting)

---

## Features

- **Real-Time Form Handling & Live Preview**: Optimistic state updates reflect every keystroke immediately in the live resume preview with zero lag—split-pane view on desktop and an `Editor / Live Preview` toggle on mobile.
- **Pre-Built Accessible UI Components**: Built on Radix UI primitives (`Accordion`, `Dialog`, `Select`, `Switch`, `Tabs`) styled with Tailwind CSS and Lucide icons.
- **Dynamic Resume Sections**:
  - Personal Information (Name, Headline, Contact, Portfolio, LinkedIn, GitHub)
  - Professional Summary (with live word and character counters)
  - Work Experience (add, delete, reorder entries, current-role toggle, dynamic achievement bullets)
  - Projects (role, timeline, URL, interactive tech-stack tag input, bullet highlights)
  - Education (degree, institution, location, graduation date, GPA, coursework/honors)
  - Technical Skills (categorized skill groups with comma/Enter tag entry)
  - Certifications & Awards
- **Design & Layout Customizer**:
  - Three distinct templates: **Modern**, **Classic**, and **Minimal**
  - Accent color presets plus a custom hex color picker
  - Font family selector (`Inter` Sans, `Merriweather` Serif, `JetBrains Mono`) and text density (`Compact`, `Standard`, `Relaxed`)
  - Section visibility toggles and up/down section reordering
- **Multi-Resume Management & Sync**:
  - Create blank or sample resumes, duplicate, rename, and delete resumes
  - Debounced auto-save (`550ms`) with live status indicator (`Saving...`, `Saved`, `Sync error`) plus manual **Save**
  - JSON backup export and JSON file import
- **PDF Download & Print**:
  - Server-side ATS-friendly vector PDF generation via **PDFKit** (`POST /api/export/pdf` and `POST /api/resumes/:id/pdf`)
  - Browser print / save-as-PDF support via `@media print` stylesheet

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite 6, Tailwind CSS v4, Radix UI, Lucide React |
| **Backend** | Node.js, Express 4, Zod (schema validation), PDFKit, CORS |
| **Persistence** | Atomic JSON file storage (`server/data/resumes.json`) with sequential write queue |
| **Testing** | Node.js built-in test runner (`node --test`) & `node:assert/strict` |

---

## Application Flow & Architecture

### High-Level Architecture

```mermaid
flowchart LR
    User["User (Browser)"] --> UI["React UI & Radix Components"]
    UI --> Hook["useResumes Hook (Optimistic State + 550ms Debounce)"]
    Hook --> Preview["Live ResumePreview (Modern / Classic / Minimal)"]
    Hook -->|"/api/* (Vite Proxy)"| Express["Express API Server (:4000)"]
    Express --> Zod["Zod Request Validation"]
    Zod --> Store["ResumeStore (Atomic JSON Queue)"]
    Store --> Data["server/data/resumes.json"]
    Zod --> PDF["pdfService (PDFKit Vector Engine)"]
    PDF -->|"application/pdf Blob"| UI
```

### End-to-End Runtime Flow

1. **Startup & Auto-Seeding**
   - The Express server initializes `ResumeStore` (`server/src/store/resumeStore.js`). If `server/data/resumes.json` does not exist, it automatically seeds a pre-filled sample resume from `server/src/data/defaultResume.js`.
   - On load, the React app (`useResumes` hook) calls `GET /api/resumes` and selects the most recently updated resume.
2. **Real-Time Editing & Debounced Auto-Save**
   - Every form or design change invokes `updateActiveResume`, which immediately updates React state so `ResumePreview` re-renders instantaneously.
   - Simultaneously, a `550ms` debounce timer queues `PUT /api/resumes/:id`. The backend validates the payload with `resumePayloadSchema` (Zod) and performs an atomic temp-file-and-rename write via `ResumeStore`.
3. **Resume Lifecycle & JSON Backup**
   - Users can create a **Sample** or **Blank** resume (`POST /api/resumes`), **Duplicate** (`POST /api/resumes/:id/duplicate`), **Delete** (`DELETE /api/resumes/:id`), export a `.json` snapshot locally, or import an existing `.json` resume (`mode: "import"`).
4. **PDF Generation & Download**
   - Clicking **Download PDF** sends the active resume payload to `POST /api/export/pdf`.
   - `generateResumePdfBuffer` (`server/src/services/pdfService.js`) renders a multi-page-aware Letter PDF matching the chosen template, accent color, font family, density scale, section order, and hidden sections, streaming `application/pdf` back to the browser as a file download.

---

## Project Structure

```text
.
├── package.json                          # Root scripts (dev, build, start, test:api)
├── .gitignore
├── README.md
├── server/
│   ├── package.json
│   ├── src/
│   │   ├── index.js                      # Server entry point (default port 4000)
│   │   ├── app.js                        # Express app, CORS, JSON parser, static dist serving
│   │   ├── data/
│   │   │   └── defaultResume.js          # Sample & blank resume factories
│   │   ├── routes/
│   │   │   └── resumeRoutes.js           # REST API + PDF export routes
│   │   ├── services/
│   │   │   └── pdfService.js             # PDFKit vector PDF renderer
│   │   ├── store/
│   │   │   └── resumeStore.js            # Atomic file store with write queue
│   │   └── validation/
│   │       └── resumeSchema.js           # Zod payload validation schemas
│   └── test/
│       └── api.test.js                   # CRUD, validation, and PDF integration tests
└── client/
    ├── package.json
    ├── index.html
    ├── vite.config.ts                    # Vite config + /api proxy to 127.0.0.1:4000
    ├── tsconfig.json
    ├── tsconfig.app.json
    └── src/
        ├── main.tsx
        ├── App.tsx                       # Split-pane layout & mobile view switcher
        ├── index.css                     # Tailwind v4 + font classes + @media print rules
        ├── types/resume.ts               # TypeScript interfaces & section metadata
        ├── hooks/useResumes.ts           # Resume state, debounced auto-save, PDF/JSON actions
        ├── lib/
        │   ├── api.ts                    # Fetch API client & PDF blob download helper
        │   └── utils.ts                  # Classname merge, UUID, and relative time helpers
        └── components/
            ├── Navbar.tsx                # Switcher, New/Duplicate/Delete, Save, JSON, PDF/Print
            ├── editor/
            │   ├── ResumeEditor.tsx      # Content vs Design & Layout tabs + Accordions
            │   ├── PersonalInfoForm.tsx
            │   ├── SummaryForm.tsx
            │   ├── ExperienceForm.tsx
            │   ├── ProjectsForm.tsx
            │   ├── EducationForm.tsx
            │   ├── SkillsForm.tsx
            │   ├── CertificationsForm.tsx
            │   └── DesignCustomizer.tsx  # Templates, accent colors, fonts, section ordering
            ├── preview/
            │   └── ResumePreview.tsx     # Scaled live resume sheet + zoom controls
            └── ui/                       # Pre-built Radix UI + Tailwind primitives
```

---

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check (`{ status: "ok", ... }`) |
| `GET` | `/api/resumes` | List all saved resumes sorted by `updatedAt` |
| `GET` | `/api/resumes/:id` | Fetch a single resume by ID |
| `POST` | `/api/resumes` | Create a resume (`mode`: `"sample"`, `"blank"`, or `"import"`) |
| `PUT` | `/api/resumes/:id` | Validate and update an existing resume |
| `POST` | `/api/resumes/:id/duplicate` | Duplicate an existing resume |
| `DELETE` | `/api/resumes/:id` | Delete a resume by ID |
| `POST` | `/api/resumes/:id/pdf` | Generate and download PDF for a stored resume |
| `POST` | `/api/export/pdf` | Generate and download PDF directly from live resume JSON |

---

## Getting Started

### Prerequisites

- **Node.js** `v18+` (tested on `v25.7.0`) and **npm**

### Installation

```bash
# Install root, server, and client dependencies
npm install
npm --prefix server install
npm --prefix client install
```

### Development Mode

```bash
# Runs Express API (port 4000) and Vite React dev server (port 5173) concurrently
npm run dev
```

Open **http://localhost:5173** in your browser. Vite proxies all `/api/*` requests to `http://127.0.0.1:4000`.

### Production Mode

```bash
# Type-check and build the React production bundle into client/dist
npm run build

# Start the Express server (serves both /api and the built frontend on port 4000)
npm start
```

Open **http://localhost:4000** in your browser.

---

## Scripts & Testing

| Command | Action |
| --- | --- |
| `npm run dev` | Start backend (`--watch`) and frontend dev servers concurrently |
| `npm run dev:server` | Start only the Node.js backend server |
| `npm run dev:client` | Start only the Vite frontend dev server |
| `npm run build` | Run `tsc -b` and build `client/dist` |
| `npm start` | Start Express production server |
| `npm run test:api` | Run backend CRUD, Zod validation, and PDF export tests (`server/test/api.test.js`) |

---

## Configuration & Troubleshooting

- **Environment Variables**:
  - `PORT` — Override backend port (defaults to `4000`). If changed, update the `/api` proxy target in `client/vite.config.ts`.
  - `RESUME_DATA_FILE` — Override path to the JSON data store (defaults to `server/data/resumes.json`).
- **"Unable to connect to Resume API"**:
  - Ensure you started both servers using `npm run dev` from the repository root (not only the Vite frontend).
  - Verify port `4000` is free (`EADDRINUSE` indicates another process is using the port; set `PORT=<free-port>` and match it in `client/vite.config.ts`).
