import { Service } from '@hazeljs/core';
import { GrpcMethod } from '@hazeljs/grpc';

@Service()
export class HeroGrpcService {
  @GrpcMethod('HeroService', 'FindOne')
  findOne(data: { id: number }) {
    return { id: data.id, name: 'Hero' };
  }

  @GrpcMethod('HeroService', 'FindMany')
  findMany() {
    return { heroes: [] };
  }
}
