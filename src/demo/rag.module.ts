import { HazelModule } from '@hazeljs/core';
import { RAG } from '@hazeljs/rag';

@RAG({ vectorDB: 'memory', embeddingModel: 'text-embedding-ada-002', chunkSize: 512 })
@HazelModule({
  providers: [],
})
export class DocsRAGModule {}
