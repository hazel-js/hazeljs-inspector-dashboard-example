import { Controller, Get } from '@hazeljs/core';
import { Serverless } from '@hazeljs/serverless';

@Serverless({ memory: 512, timeout: 30, runtime: 'aws-lambda' })
@Controller('/lambda')
export class LambdaController {
  @Get()
  handler() {
    return { message: 'Hello from serverless!' };
  }
}
