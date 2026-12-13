import { Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TASK_LABEL, TASK_SERVICE_ALIAS } from './task.constants';
import { Public } from '../common/decorators/public.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
//import { DemoAuthGuard } from '../common/guards/demo-auth.guard';

@Controller('tasks')
export class TasksController {
    constructor(
        private readonly tasksService: TasksService,
        @Inject(TASK_LABEL)
        private readonly tasksLabel: string,
        @Inject(TASK_SERVICE_ALIAS)
        private readonly taskServiceAlias: TasksService
    ){
        console.log(this.tasksLabel)
        console.log(this.taskServiceAlias.findAll())
    }

    @Get()
    //@UseGuards(DemoAuthGuard)
    @Public()
    findAll(){
        return this.tasksService.findAll()
    }

    @Post()
    @Roles("member", "admin")
    create(
        @Body() task: CreateTaskDto,
        @CurrentUser('id') id:number
    ){
        console.log(`[current user id: ${id}]`)
        return this.tasksService.create(task)
    }

    @Put(":id")
    @Roles("admin")
    update(@Body() task: UpdateTaskDto, @Param("id", ParseIntPipe) id: number){
        return this.tasksService.update(task, id)
    }

    @Delete(":id")
    delete(@Param("id", ParseIntPipe) id: number){
        return this.tasksService.delete(id)
    }
}
