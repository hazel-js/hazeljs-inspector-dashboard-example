import { Resolver, Query, Mutation } from '@hazeljs/graphql';

@Resolver()
export class DemoResolver {
  @Query()
  hello() {
    return 'Hello from GraphQL!';
  }

  @Query('demo')
  getDemo() {
    return { id: '1', name: 'Demo' };
  }

  @Mutation()
  createDemo(_input: { name: string }) {
    return { id: '2', name: 'Created' };
  }
}
