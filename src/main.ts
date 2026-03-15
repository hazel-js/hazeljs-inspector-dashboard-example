/**
 * hazeljs-inspector-dashboard-example
 *
 * Example app demonstrating HazelJS Inspector. Explore routes, modules,
 * providers, cron jobs, agents, AI, RAG, GraphQL, gRPC, Kafka, flows,
 * data pipelines, serverless, ML models, events, prompts and more at
 * http://localhost:3000/__hazel
 *
 * Quick start:
 *   npm install
 *   npm run dev
 *
 * Then open http://localhost:3000/__hazel for the Inspector dashboard.
 */

import { HazelApp } from '@hazeljs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const port = parseInt(process.env.PORT ?? '3000', 10);

  console.log('[bootstrap] Creating HazelApp...');
  const app = new HazelApp(AppModule);
  console.log('[bootstrap] HazelApp created');
  console.log('[bootstrap] Starting server...');
  await app.listen(port);
  console.log('[bootstrap] Server listening');

  // Setup gateway, discovery, resilience for Inspector overview (after server starts)
  try {
    const { setupGatewayAndDiscovery, setupResilience } = await import('./infra/gateway-discovery.setup');
    await setupGatewayAndDiscovery(port);
    setupResilience();
  } catch (err) {
    console.warn('Gateway/Discovery setup skipped:', (err as Error).message);
  }

  console.log(`
┌──────────────────────────────────────────────────────────────────┐
│       HazelJS Inspector Dashboard Example                        │
├──────────────────────────────────────────────────────────────────┤
│  Server running on http://localhost:${port}                          │
│                                                                  │
│  Inspector: http://localhost:${port}/__hazel                        │
│  (Overview: Gateway, Discovery, Resilience, Health, Runtime +      │
│   Routes, Modules, Providers, Jobs, Agents, AI, RAG, GraphQL,     │
│   gRPC, Kafka, Flows, Data, Serverless, ML, Events, Prompts)       │
│                                                                  │
│  Demo API:                                                       │
│  GET  /api/users       List users                               │
│  GET  /api/users/:id    Get user by ID                           │
│  GET  /api/health       Health check                             │
│  GET  /ai/generate      AI generate (demo)                        │
│  GET  /lambda           Serverless handler (demo)                 │
│  POST /graphql          GraphQL endpoint                          │
│                                                                  │
│  GET  /health           Liveness probe                            │
│  GET  /ready            Readiness probe                          │
└──────────────────────────────────────────────────────────────────┘
  `);
}

bootstrap().catch((err) => {
  console.error('Bootstrap failed:', err);
  process.exit(1);
});
