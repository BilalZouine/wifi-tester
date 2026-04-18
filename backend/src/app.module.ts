import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { SpeedModule } from './speed/speed.module';

@Module({
  imports: [HealthModule, SpeedModule],
})
export class AppModule {}
