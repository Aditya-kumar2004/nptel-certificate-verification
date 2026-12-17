# NPTEL Certificate Verification

A React + Vite frontend that serves certificate verification pages and PDFs dynamically by roll number. New certificates can be added simply by placing `<rollNo>.pdf` files inside `frontend/public/certificates/` (or `dist/certificates/` on a self-hosted server).

## Project Structure

```text
Certificate-Verification/
└── frontend/
    ├── index.html                  # App title and favicon (/favicon.png)
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   ├── favicon.png             # Transparent browser tab icon
    │   └── certificates/
    │       └── NPTE26MA110S1437301873.pdf
    └── src/
        ├── App.jsx                 # React Router routes, course extraction & PDF viewer
        ├── App.css                 # Page background and .certificate-button styles
        ├── index.css
        └── main.jsx
```

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser—it redirects to the sample certificate page:

- **Landing page:** `http://localhost:5173/noc/E_Certificate/NPTE26MA110S1437301873`
- **Opened PDF URL:** `http://localhost:5173/content/noc/NOC26/SEM2/Ecertificates/106/noc26-ma110/Course/NPTE26MA110S1437301873.pdf`

## How Routing Works

Configured in `frontend/src/App.jsx` using `react-router-dom`:

1. **Landing Route (`/noc/E_Certificate/:rollNo`)**
   - Reads `rollNo` via `useParams()`.
   - Automatically extracts the 2-digit year and course code from `rollNo` (e.g., `NPTE26MA110S1437301873` → `session: NOC26`, `courseCode: noc26-ma110`), using defaults `DEFAULT_SEM = "SEM2"` and `DEFAULT_FOLDER_ID = "106"`.
   - Renders the **Course Certificate** link (`target="_blank"`, `rel="noopener noreferrer"`) pointing to:
     `/content/noc/${session}/SEM2/Ecertificates/106/${courseCode}/Course/${rollNo}.pdf`.
2. **PDF Viewer Route (`/content/noc/:session/:sem/Ecertificates/:folderId/:courseCode/Course/:rollNo.pdf`)**
   - Verifies `/certificates/${rollNo}.pdf` exists and returns `application/pdf`, then displays it in a full-viewport `<iframe>` (or shows `Certificate not found.` if missing).
3. **Fallback Route (`*`)**
   - Redirects `/` and unrecognized paths to `/noc/E_Certificate/NPTE26MA110S1437301873`.

## Adding New Certificates

1. Name each PDF exactly after its roll number (`<rollNo>.pdf`), matching case (Linux/cloud servers are case-sensitive).
2. Add the PDF file:
   - **Locally (before building):** Place `<rollNo>.pdf` in `frontend/public/certificates/`.
   - **Self-hosted server (Nginx / Apache / VPS / cPanel):** Upload `<rollNo>.pdf` directly into the `certificates/` folder inside the deployed `dist/` directory—no rebuild required.
   - **Git-deployed static hosts (Vercel / Netlify / GitHub Pages / Cloudflare Pages):** Add `<rollNo>.pdf` to `frontend/public/certificates/` and push/re-deploy so `npm run build` copies it into `dist/certificates/`.
3. Visit `/noc/E_Certificate/<rollNo>` to view and open the certificate.

> **Note:** Update `DEFAULT_ROLL_NO`, `DEFAULT_SEM`, or `DEFAULT_FOLDER_ID` in `frontend/src/App.jsx` (and `<title>` in `frontend/index.html`) if you replace the default sample certificate.

## Scripts

Run inside `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build production assets into `frontend/dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Deployment Note

Because client-side routing uses `BrowserRouter`, configure your production web server or hosting platform to rewrite non-file routes (such as `/noc/E_Certificate/...` and `/content/noc/...`) to `index.html`, while serving static files under `/certificates/` directly.
