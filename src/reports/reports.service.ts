import { Injectable } from '@nestjs/common';
import { TasksService } from '../tasks/tasks.service';
import { ClockService } from '../common/clock.service';

@Injectable()
export class ReportsService {
    constructor(
        private readonly tasksService: TasksService,
        private readonly clockService: ClockService
    ){}

    summary(){
        const tasks = this.tasksService.findAll();

        return {
            total: tasks.length,
            completed: tasks.filter(task=>task.status === "done").length,
            date:this.clockService.now()
        }
    }
}
