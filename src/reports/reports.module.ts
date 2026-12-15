import { MailOptions } from './../mail/mail.constant';
import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { TasksService } from '../tasks/tasks.service';
import { ClockService } from '../common/clock.service';
import { ReportsController } from './reports.controller';
import { MailService } from '../mail/mail.service';
import { MailModule } from '../mail/mail.module';
import { TasksModule } from '../tasks/tasks.module';
import { ConfigService } from '@nestjs/config';

@Module({
  providers:[
    //providers: [ReportsService, TasksService],
    {provide:TasksService, useClass:TasksService},
    {provide:ReportsService, useClass: ReportsService},
  ],
  imports:[
    TasksModule, 
    //MailModule.forRoot({from:"test@email.com"})
    MailModule.forRootAsync({
      inject:[ConfigService],
      useFactory: (config: ConfigService): MailOptions => ({
        from:config.getOrThrow<string>('SUPER_ADMIN_EMAIL')
      }),
    })

  ],
  controllers: [ReportsController],
})
export class ReportsModule {}
