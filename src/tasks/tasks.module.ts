export type TaskOptions = {
    defaultStatus: string
}
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { HELLO, TASK_LABEL, TASK_OPTIONS, TASK_SERVICE_ALIAS } from './task.constants';
import { RequestLoggerMiddleware } from '../common/midleware/request-logger.middleware';
import { DemoAuthGuard } from '../common/guards/demo-auth.guard';
import { ConfigService } from '@nestjs/config';

@Module({
  controllers: [TasksController],
  providers: [
    DemoAuthGuard,
    //TasksService,
    //The above is the short hand form
    //Below is the long hand form
    {provide: TasksService, useClass: TasksService},
    {
      provide:TASK_OPTIONS,
      //useValue:{defaultStatus:"todo"}
      useFactory: (config: ConfigService): TaskOptions => ({
        defaultStatus: config.getOrThrow<string>("TASK_DEFAULT_STATUS")
      }),
      inject:[ConfigService]
    },
    {
      provide: HELLO,
      useValue:"Hello"
    },
    {
      provide:TASK_LABEL,
      //The must follow the order used to inject
      useFactory(options: TaskOptions, hello:string) {
        return `New tasks start as ${options.defaultStatus} and ${hello}.`
      },
      //The order is very important
      inject:[TASK_OPTIONS, HELLO],
      //useFactory:() => "Tasks"
    },
    //Resolve to existing class already included in the provider.
    {
      provide:TASK_SERVICE_ALIAS,
      useExisting:TasksService
    }
  ],
  exports:[TasksService, TASK_OPTIONS]
})
export class TasksModule {
  // configure(consumer: MiddlewareConsumer) {
  //   consumer.apply(RequestLoggerMiddleware).forRoutes(TasksController)
  // }
}
