import { Flow, Entry, Node, Edge } from '@hazeljs/flow';

@Flow('demo-order-flow', '1.0.0')
export class DemoOrderFlow {
  @Entry()
  @Node('start')
  @Edge('validate')
  start() {
    return { status: 'started' };
  }

  @Node('validate')
  @Edge('process')
  validate() {
    return { valid: true };
  }

  @Node('process')
  @Edge('complete')
  process() {
    return { processed: true };
  }

  @Node('complete')
  complete() {
    return { done: true };
  }
}
