# Multi-Company DSR Demo Website

Standalone static demo website wired to `dpo-assistant-ingestor` `/api/public/dsar/*` endpoints for non-GMR companies customized in Dutro (`Customization` tab).

## Usage
- **Stage (default)**: `https://<deployed-domain>/?companyId=<company-uuid>`
- **Dev**: `https://<deployed-domain>/?companyId=<company-uuid>&env=dev`
- **Local**: `npx serve -l 8080 .` and open `http://localhost:8080/?companyId=<company-uuid>` (targets `http://localhost:8090` by default, or pass `?dsarApi=http://localhost:8090`)
