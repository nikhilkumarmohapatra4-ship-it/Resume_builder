# ResumeForge — Full-Stack Resume Builder Web Application

A full-stack Resume Builder application built with **React**, **TypeScript**, **Tailwind CSS**, **Radix UI**, and **Node.js / Express** with real-time live preview, multi-template customization, persistent backend storage, and server-side **PDFKit** vector PDF export.

## Features

- **Real-Time Form Handling & Live Preview**: Instant split-pane live preview on desktop and quick `Editor / Live Preview` switcher on mobile.
- **Pre-Built Accessible UI Components**: Built using Radix UI primitives (`Tabs`, `Accordion`, `Dialog`, `Select`, `Switch`) styled with Tailwind CSS and Lucide icons.
- **Multiple Resume Templates & Customization**: Switch between `Modern`, `Classic`, and `Minimal` layouts, customize accent colors, font family (`Inter`, `Merriweather`, `JetBrains Mono`), text density, and toggle/reorder sections dynamically.
- **Full-Stack Persistence**: Node.js + Express REST API (`/api/resumes`) with debounced auto-save, multi-resume management (Create Sample/Blank, Duplicate, Delete), and JSON import/export.
- **PDF Download Functionality**: Server-side ATS-friendly vector PDF generation (`POST /api/export/pdf` and `POST /api/resumes/:id/pdf`) via `pdfkit`, plus print stylesheet (`window.print()`) support.

## Project Structure

- `server/` — Express API, Zod validation, atomic JSON persistence (`server/data/resumes.json`), PDFKit export service, and Node test suite (`server/test/api.test.js`)
- `client/` — React + TypeScript + Vite frontend with Radix UI components, real-time editor forms, and live resume preview templates

## Getting Started

```bash
# Install dependencies (root, server, client)
npm install
npm --prefix server install
npm --prefix client install

# Run both backend (port 4000) and frontend (port 5173) concurrently
npm run dev
```

### Other Scripts

- `npm run test:api` — Run backend API & PDF generation integration tests
- `npm run build` — Type-check (`tsc -b`) and build the React production bundle (`client/dist`)
- `npm start` — Run the Node.js server (also serves `client/dist` when built)
