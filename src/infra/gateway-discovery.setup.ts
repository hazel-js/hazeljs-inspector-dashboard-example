/**
 * Gateway, Discovery, and Resilience setup for Inspector overview demo.
 * Registers instances with InspectorRuntime so the Inspector can display them.
 */

import { InspectorRuntime } from '@hazeljs/inspector';
import { GatewayServer } from '@hazeljs/gateway';
import { DiscoveryClient, MemoryRegistryBackend } from '@hazeljs/discovery';
import { ServiceStatus } from '@hazeljs/discovery';
import { CircuitBreakerRegistry } from '@hazeljs/resilience';

export async function setupGatewayAndDiscovery(port: number): Promise<void> {
  const backend = new MemoryRegistryBackend();

  // Register mock service instances (this app + a couple of demo services)
  await backend.register({
    id: `user-service:127.0.0.1:${port}:${Date.now()}`,
    name: 'user-service',
    host: '127.0.0.1',
    port,
    protocol: 'http',
    status: ServiceStatus.UP,
    lastHeartbeat: new Date(),
    registeredAt: new Date(),
    metadata: { version: '1.0.0' },
  });

  await backend.register({
    id: `order-service:127.0.0.1:${port + 1}:${Date.now()}`,
    name: 'order-service',
    host: '127.0.0.1',
    port: port + 1,
    protocol: 'http',
    status: ServiceStatus.UP,
    lastHeartbeat: new Date(),
    registeredAt: new Date(),
    metadata: { version: '1.0.0' },
  });

  await backend.register({
    id: `order-service:127.0.0.1:${port + 2}:${Date.now()}`,
    name: 'order-service',
    host: '127.0.0.1',
    port: port + 2,
    protocol: 'http',
    status: ServiceStatus.UP,
    lastHeartbeat: new Date(),
    registeredAt: new Date(),
    metadata: { version: '2.0.0' },
  });

  const discovery = new DiscoveryClient({}, backend);
  const gateway = GatewayServer.fromConfig(
    {
      discovery: {},
      routes: [
        { path: '/api/users', serviceName: 'user-service' },
        { path: '/api/users/*', serviceName: 'user-service' },
        { path: '/api/orders', serviceName: 'order-service' },
        { path: '/api/orders/*', serviceName: 'order-service' },
      ],
    },
    backend
  );

  InspectorRuntime.registerGateway(gateway);
  InspectorRuntime.registerDiscovery(discovery);
}

export function setupResilience(): void {
  // Create circuit breakers so they appear in the Inspector
  CircuitBreakerRegistry.getOrCreate('user-service');
  CircuitBreakerRegistry.getOrCreate('order-service');
  CircuitBreakerRegistry.getOrCreate('payment-service');
}
