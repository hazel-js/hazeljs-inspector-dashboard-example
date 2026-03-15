import { Service } from '@hazeljs/core';
import { Cron } from '@hazeljs/cron';
import { CronExpression } from '@hazeljs/cron';

@Service()
export class TaskService {
  @Cron({ cronTime: CronExpression.EVERY_MINUTE, name: 'heartbeat' })
  heartbeat() {
    console.log('[TaskService] Heartbeat at', new Date().toISOString());
  }

  @Cron({ cronTime: '0 * * * * *', name: 'hourly-cleanup' })
  hourlyCleanup() {
    console.log('[TaskService] Hourly cleanup at', new Date().toISOString());
  }
}
