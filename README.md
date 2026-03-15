# HazelJS Inspector Dashboard Example

Example app demonstrating the **HazelJS Inspector** — a framework-aware metadata explorer and DevTools dashboard.

## What's Included

- **Inspector** at `/__hazel` — Overview, Routes, Modules, Providers, Jobs, Runtime stats
- **Demo API** — User controller with `GET /api/users` and `GET /api/users/:id`
- **Cron jobs** — Heartbeat (every minute) and hourly cleanup
- **Health** — `GET /api/health`

## Quick Start

```bash
# From the hazeljs-inspector-dashboard-example directory
npm install
npm run dev
```

Then open **http://localhost:3000/__hazel** in your browser.

## Inspector Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /__hazel` | DevTools UI dashboard |
| `GET /__hazel/inspect` | Full snapshot (JSON) |
| `GET /__hazel/routes` | All registered routes |
| `GET /__hazel/modules` | Module tree |
| `GET /__hazel/providers` | Providers |
| `GET /__hazel/jobs` | Cron jobs |
| `GET /__hazel/stats` | Runtime stats (memory, uptime) |

## Project Structure

```
src/
├── main.ts           # Bootstrap
├── app.module.ts     # Root module with InspectorModule
└── user/
    ├── user.module.ts
    ├── user.controller.ts   # GET /api/users, /api/users/:id
    ├── health.controller.ts # GET /api/health
    └── task.service.ts      # Cron jobs
```

## Requirements

- Node.js 14+
- HazelJS monorepo at `../hazeljs` (for local development)

## License

Apache-2.0
