# NPTEL Certificate Verification (Frontend)

React + Vite application for serving certificate verification pages and PDFs dynamically by roll number.

See the root [README.md](../README.md) for the full architecture and deployment guide, or run locally from this directory:

```bash
npm install
npm run dev
```

## Quick Reference

- **Drop new PDFs here:** `public/certificates/<rollNo>.pdf`
- **Landing URL:** `/noc/E_Certificate/<rollNo>`
- **PDF Viewer URL:** `/content/noc/<session>/SEM2/Ecertificates/106/<courseCode>/Course/<rollNo>.pdf`
- **Build for production:** `npm run build` (outputs to `dist/` and copies `public/certificates/` into `dist/certificates/`)
- **Lint:** `npm run lint`
- **Preview build:** `npm run preview`
