import { Service } from '@hazeljs/core';
import { KafkaConsumer, KafkaSubscribe } from '@hazeljs/kafka';

@KafkaConsumer({ groupId: 'demo-consumer' })
@Service()
export class DemoKafkaConsumer {
  @KafkaSubscribe('orders')
  async handleOrders(_payload: unknown) {
    console.log('[Kafka] orders');
  }

  @KafkaSubscribe('events')
  async handleEvents(_payload: unknown) {
    console.log('[Kafka] events');
  }
}
