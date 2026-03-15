import { Controller, Get } from '@hazeljs/core';
import { AIFunction } from '@hazeljs/ai';

@Controller('/ai')
export class AIController {
  @Get('/generate')
  @AIFunction({ provider: 'openai', model: 'gpt-4', streaming: false })
  async generate(_prompt: string) {
    return { text: 'Generated response' };
  }

  @Get('/summarize')
  @AIFunction({ provider: 'anthropic', model: 'claude-3', streaming: true })
  async summarize(_text: string) {
    return { summary: 'Summary' };
  }
}
