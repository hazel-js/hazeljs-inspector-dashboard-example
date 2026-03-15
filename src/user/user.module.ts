import { HazelModule } from '@hazeljs/core';
import { UserController } from './user.controller';
import { HealthController } from './health.controller';
import { TaskService } from './task.service';

@HazelModule({
  controllers: [UserController, HealthController],
  providers: [TaskService],
})
export class UserModule {}
