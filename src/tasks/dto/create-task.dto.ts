import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateTaskDto{
    @MaxLength(10, {message:"Title maximum length is 10"})
    @IsString({message:"Title must be a string"})
    @IsNotEmpty({message:"Title is required"})
    title:string
}