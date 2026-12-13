export type TaskOptions = {
    defaultStatus: TaskStatus
}


export type TaskStatus = "done" | "todo"

export type TaskType = {
    title: string,
    id: number,
    status: TaskStatus
}