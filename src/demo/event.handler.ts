import { Service } from '@hazeljs/core';
import { OnEvent } from '@hazeljs/event-emitter';

@Service()
export class OrderEventHandler {
  @OnEvent('order.created')
  handleOrderCreated(payload: unknown) {
    console.log('[Event] order.created', payload);
  }

  @OnEvent('user.registered')
  handleUserRegistered(payload: unknown) {
    console.log('[Event] user.registered', payload);
  }
}
