import { HazelModule } from '@hazeljs/core';
import { InspectorModule } from '@hazeljs/inspector';
import { CronModule } from '@hazeljs/cron';
import { UserModule } from './user/user.module';
import { DemoModule } from './demo/demo.module';

@HazelModule({
  imports: [
    InspectorModule.forRoot({
      inspectorBasePath: '/__hazel',
      developmentOnly: true,
      exposeUi: true,
      exposeJson: true,
    }),
    CronModule.forRoot(),
    UserModule,
    DemoModule,
  ],
})
export class AppModule {}
