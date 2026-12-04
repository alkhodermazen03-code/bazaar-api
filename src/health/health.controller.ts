import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  // GET /health
  @Get()
  check(): { status: string } {
    // Nest turns the returned object into JSON response
    return { status: 'OK' };
  }
}
