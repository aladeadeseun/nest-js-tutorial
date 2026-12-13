import { IsIn, IsNotEmpty, IsOptional, MaxLength } from "class-validator";
import type { TaskStatus } from "../task.type";

export class UpdateTaskDto{
    @MaxLength(10)
    @IsOptional()
    @IsNotEmpty()
    title?:string;

    @IsOptional()
    @IsIn(['todo', 'done'])
    status?:TaskStatus
}