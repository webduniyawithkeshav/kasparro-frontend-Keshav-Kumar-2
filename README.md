# Frontend Engineering Assignment — scaffold

This repository contains a Next.js 14 app scaffold using the App Router, TypeScript, and Tailwind CSS.

Structure (partial):
- src/app — routes and layouts
- src/components — shared components
- src/data — sample JSON content
- src/store — lightweight stores
- src/types — TypeScript types

Next steps:
- Run `npm install` to install dependencies
- Run `npm run dev` to start the dev server

Audit data model 📦

The audit system uses the following JSON schema in `src/data/audit/content.json` and TypeScript types in `src/types/audit.ts`:

- `AuditReport` — `{ brandId, lastRun, modules: AuditModule[] }`
- `AuditModule` — `{ id, name, score, insights: string[], issues: AuditIssue[], recommendations: AuditRecommendation[] }`

Everything in the UI (audit module list and details) maps directly to these fields.

