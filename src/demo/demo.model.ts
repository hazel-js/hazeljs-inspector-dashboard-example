import { Service } from '@hazeljs/core';
import { Model } from '@hazeljs/ml';

@Model({ name: 'sentiment-demo', version: '1.0.0', framework: 'onnx' })
@Service()
export class SentimentDemoModel {
  predict(_text: string) {
    return { sentiment: 'neutral', score: 0.5 };
  }
}
