import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { TaskOptions, TaskType } from './task.type';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TASK_OPTIONS } from './task.constants';


@Injectable()
export class TasksService {
    
    constructor(
        @Inject(TASK_OPTIONS)
        private readonly options: TaskOptions
    ){}

    private readonly tasks: TaskType[] = []
    private nextId: number = 1

    findAll(){
        return this.tasks
    }

    create(dto: CreateTaskDto){
        const task: TaskType = {
            id:this.nextId++,
            title:dto.title,
            status:this.options.defaultStatus
        }

        this.tasks.push(task)

        return task
    }

    findOne(id: number){

        const task: TaskType | undefined = this.tasks.find(t => t.id === id)

        if(!task) throw new NotFoundException({message:"Task not found.",})
        
        return task
    }

    update(dto: UpdateTaskDto, id: number){
        const task = this.findOne(id)

        if(dto.title){
            task.title = dto.title
        }

        if(dto.status){
            task.status = dto.status
        }

        return task
    }

    delete(id: number){
        const index = this.tasks.findIndex(t=>t.id === id)

        if(index < 0)
            throw new NotFoundException({message:"Task not found"})

        const task = this.tasks[id]

        this.tasks.splice(index, 1)

        return task
    }
}
