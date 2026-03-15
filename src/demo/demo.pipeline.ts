import { Service } from '@hazeljs/core';
import { Pipeline, Transform } from '@hazeljs/data';

@Pipeline('demo-etl-pipeline')
@Service()
export class DemoETLPipeline {
  @Transform({ step: 1, name: 'extract' })
  async extract(_input: unknown) {
    return { data: [] };
  }

  @Transform({ step: 2, name: 'transform' })
  async transform(input: { data: unknown[] }) {
    return { ...input, transformed: true };
  }

  @Transform({ step: 3, name: 'load' })
  async load(input: { data: unknown[]; transformed: boolean }) {
    return input;
  }
}
