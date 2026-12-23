# Multi-Company DSR Demo Website

Standalone storefront and Data Principal Rights (DSR) demo website wired to `dpo-assistant-ingestor` `/api/public/dsar/*` endpoints via two environment variables (`DSAR_BACKEND_URL` and `DSAR_COMPANY_NAME`). No backend URLs or URL query parameter overrides (`?companyId=`, `?env=`) are hardcoded.

## Environment Variables
- `DSAR_BACKEND_URL`: Target `dpo-assistant-ingestor` base URL (e.g. `https://backend-oci-dev.dutientlabs.ai`, `https://backend-oci-stage.dutientlabs.ai`, or `http://localhost:8090`).
- `DSAR_COMPANY_NAME`: Active organization name in Dutro (`companies.company_name`) to load on startup.

## Running
- **Vercel**: Set `DSAR_BACKEND_URL` and `DSAR_COMPANY_NAME` in Project Environment Variables. `npm run build` generates `env-config.js` and `/api/public/dsar/[...path].js` proxies requests same-origin using `DSAR_BACKEND_URL`.
- **Nginx / Docker (`*.dutientlabs.ai`)**: Run `npm run build` with `DSAR_BACKEND_URL` and `DSAR_COMPANY_NAME` set to generate `env-config.js`, then serve the directory statically.
- **Local**: Copy `.env.example` to `.env`, set `DSAR_BACKEND_URL` and `DSAR_COMPANY_NAME`, and run `npm run dev` (serves on `http://localhost:3001`).
