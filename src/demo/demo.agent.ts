import { Agent, Tool } from '@hazeljs/agent';

@Agent({ name: 'demo-agent', description: 'Demo agent for inspector' })
export class DemoAgent {
  @Tool({ name: 'getTime', description: 'Get current time' })
  getTime() {
    return new Date().toISOString();
  }

  @Tool({ name: 'echo', description: 'Echo back the input' })
  echo(input: string) {
    return input;
  }
}
