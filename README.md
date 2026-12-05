# Indian History Archives

> **Discover. Document. Preserve.**

Indian History Archives is a free, publicly accessible academic digital encyclopedia and historical research platform dedicated to documenting the history of the Indian subcontinent across all regions, communities, dynasties, religions, and periods with source transparency and clear epistemic distinctions.

---

## Architecture Overview

### 1. Active Runtime (Frontend + Express Gemini Proxy)
- **Frontend (`src/`)**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide icons, and Leaflet (`leaflet`) for interactive approximate historical GeoJSON cartography.
- **Isolated API Service Layer (`src/services/archiveApi.ts`)**: Mirrors REST collection contracts across all 16 MongoDB-aligned collections (`historical_periods`, `regions`, `dynasties`, `rulers`, `chapters`, `events`, `places`, `sources`, `citations`, `questions`, `maps`, `relationships`, `media`, `users`, `bookmarks`, `corrections`).
- **Local Persistence Transparency**: In this Node.js runtime, archival records load from curated TypeScript datasets (`src/data/`) while bookmarks, chapter reading progress, reader errata submissions, and editorial studio drafts/workflow transitions persist locally in browser `localStorage`. It does **not** pretend to be a connected MongoDB Atlas database or live Firebase login.
- **Live Server-Side Gemini RAG (`server.ts`)**: Exposes `POST /api/ask-archives` using `@google/genai` (`gemini-4-hydrogen`) strictly server-side (never exposing `GEMINI_API_KEY` to the browser). Grounded solely in published archive chapters, dynasties, figures, events, and verified primary/secondary sources, distinguishing *Established Evidence* from *Scholarly Debates* and refusing to fabricate unsupported facts.

### 2. Ready-to-Deploy Python FastAPI + MongoDB Atlas + Firebase Auth Blueprint (`backend_blueprint/`)
- `backend_blueprint/models.py` — Pydantic v2 schemas and MongoDB Atlas index definitions for all 16 collections.
- `backend_blueprint/main.py` — FastAPI REST endpoints with Motor async MongoDB driver, Firebase Auth Bearer JWT verification, role-based editorial guards (`contributor`, `editor`, `reviewer`, `admin`), 6-stage editorial workflow transitions, and server-side Gemini RAG.
- `backend_blueprint/requirements.txt` — Python dependency manifest for Render deployment.

---

## Key Features
- **Complete Period Directory**: Overlapping chronological framework (Prehistoric, Ancient, Early Medieval, Medieval, Early Modern, Colonial, and Modern India) with historiographical overlap notes.
- **25 Catalogued Dynasties & 6 Full 19-Part Monographs**: Equal 4-chapter deep academic coverage (24 complete chapters) across the Maurya Empire, Gupta Empire, Ahom Kingdom, Maratha Empire, Chola Dynasty, and Vijayanagara Empire, plus regional coverage including Northeast India, Deccan, South, East, West, and North India.
- **Editorial 3-Column Book Reader**: Sticky chapter contents, reading progress tracker, font scale controls (`sm`/`md`/`lg`/`xl`), drop caps, clickable inline citation cards, right-hand historical facts rail, primary evidence matrix, scholarly debates, and embedded chapter assessments.
- **Interactive Historical Maps (Leaflet + GeoJSON)**: Approximate pre-modern territory boundaries (explicitly labeled as non-modern approximations), capitals, forts, battlefields, epigraphic sites, and historical trade/maritime routes.
- **Comparative Timeline & Simultaneous Kingdoms**: Filterable BCE/CE chronology alongside a Simultaneous Independent Kingdoms comparator.
- **Research & Source Library**: 9 source categories and 5 epistemic standards (*Established Evidence*, *Scholarly Interpretation*, *Disputed Claim*, *Traditional Account*, *Uncertain Chronology*).
- **Question Bank**: 8 assessment formats (including interactive chronological ordering) across 4 academic difficulty levels.
- **Editorial Studio (`/admin`)**: Role-based preview gate, 6-stage workflow pipeline (`draft` → `research_review` → `citation_check` → `editorial_approval` → `published` / `revision_requested`), CRUD forms, revision history, and reader errata review queue.

---

## Local Development

```bash
npm install
npm run dev
```

The Express + Vite middleware server runs on `http://localhost:3000`.

### Production Build

```bash
npm run build
npm start
```

---

## Deploying Frontend (Vercel) & Python Backend (Render + MongoDB Atlas)

1. **Database (MongoDB Atlas)**: Create a cluster, copy the connection string into `MONGODB_URI`, and seed the 16 collections matching `src/types/archive.ts`.
2. **Authentication (Firebase Auth)**: Enable Firebase Authentication and provision a service account for `firebase-admin` in the FastAPI backend.
3. **Backend (Render)**: Deploy `backend_blueprint/` as a Python Web Service with start command:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port $PORT
   ```
   Configure `MONGODB_URI`, `MONGODB_DB_NAME`, `GEMINI_API_KEY`, `CORS_ORIGINS`, and Firebase credentials in Render environment variables.
4. **Frontend (Vercel)**: Deploy the repository root with build command `npm run build` and output directory `dist`, setting `VITE_API_BASE_URL` to your Render service URL.
