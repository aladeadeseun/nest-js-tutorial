import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { TasksService } from '../tasks/tasks.service';
import { ClockService } from '../common/clock.service';
import { ReportsController } from './reports.controller';
import { TASK_OPTION_PROVIDER } from '../tasks/tasks.module';

@Module({
  
  providers:[
    //providers: [ReportsService, TasksService],
    {provide:TasksService, useClass:TasksService},
    {provide:ReportsService, useClass: ReportsService},
    TASK_OPTION_PROVIDER
  ],
  imports:[],
  controllers: [ReportsController],
})
export class ReportsModule {}
