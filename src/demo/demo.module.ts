import { HazelModule } from '@hazeljs/core';
import { AgentModule } from '@hazeljs/agent';
import { AIModule } from '@hazeljs/ai';
import { EventEmitterModule } from '@hazeljs/event-emitter';
import { GraphQLModule } from '@hazeljs/graphql';
import { MLModule } from '@hazeljs/ml';
import { DataModule } from '@hazeljs/data';
import { RAGModule } from '@hazeljs/rag';
import { OrderEventHandler } from './event.handler';
import { LambdaController } from './lambda.controller';
import { AIController } from './ai.controller';
import { DemoResolver } from './graphql.resolver';
import { DemoAgent } from './demo.agent';
import { SentimentDemoModel } from './demo.model';
import { DemoETLPipeline } from './demo.pipeline';
import { DemoOrderFlow } from './demo.flow';
import { DocsRAGModule } from './rag.module';

@HazelModule({
  imports: [
    EventEmitterModule.forRoot(),
    AgentModule.forRoot({ agents: [DemoAgent] }),
    AIModule.register({}),
    GraphQLModule.forRoot({ path: '/graphql', resolvers: [DemoResolver] }),
    MLModule.forRoot({ models: [SentimentDemoModel] }),
    DataModule.forRoot(),
    RAGModule.forRoot(),
    DocsRAGModule,
  ],
  controllers: [LambdaController, AIController],
  providers: [OrderEventHandler, DemoAgent, DemoETLPipeline, DemoOrderFlow],
})
export class DemoModule {}
