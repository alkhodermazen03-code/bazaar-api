import { Module } from '@nestjs/common';
// The import ends in .js, not .ts: Node runs the complied files in dist /.
import { HealthController } from './health.controller.js';

// HealthModule groups everything of the health feature.
@Module({
  controllers: [HealthController],
})
export class HealthModule {}
