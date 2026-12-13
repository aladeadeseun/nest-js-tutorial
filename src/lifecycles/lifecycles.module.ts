import { Module } from '@nestjs/common';
import { LifecyclesService } from './lifecycles.service';
import { LifecyclesController } from './lifecycles.controller';

@Module({
  providers: [LifecyclesService],
  controllers: [LifecyclesController]
})
export class LifecyclesModule {}
