import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { ReportsModule } from './reports/reports.module';
import ClockModule from './common/clock.module';
import { RequestLoggerMiddleware } from './common/midleware/request-logger.middleware';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { DemoAuthGuard } from './common/guards/demo-auth.guard';
import RolesGuard from './common/guards/roles.guard';
import { TimingInterceptor } from './common/interceptors/timing.interceptors';
import { ResponseInterceptor } from './common/interceptors/response.interceptors';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { LifecyclesModule } from './lifecycles/lifecycles.module';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './configuration/env.validation';
import appConfig from './configuration/app.config';

@Module({
  imports: [
    ClockModule, 
    TasksModule, 
    ReportsModule, 
    LifecyclesModule, 
    ConfigModule.forRoot({
      //Make it available to other module
      isGlobal:true,
      envFilePath:'.env',
      validate:validateEnv,
      load:[appConfig]
    })
  ],
  controllers: [AppController],
  providers: [
    AppService,
    //Adding it as global auth
    {
      provide: APP_GUARD,
      useClass: DemoAuthGuard,
    },
    {
      provide:APP_GUARD,
      useClass:RolesGuard
    },
    {
      provide:APP_INTERCEPTOR,
      useClass:TimingInterceptor
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor
    },
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter
    }
  ],
})
export class AppModule implements NestModule{
  //Add global middleware
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes("*")
  }
}
