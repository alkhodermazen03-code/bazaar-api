import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';

//  The root module. Nest starts here and loads every module in `imports`.
@Module({
  imports: [HealthModule],
})
export class AppModule {}
