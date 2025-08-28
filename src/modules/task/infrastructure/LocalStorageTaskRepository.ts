/*Aca esta toda la implemetacion que no conoce TaskService*/ 

import type { ITaskRepository } from "../domain/ITaskRepository";
import type {BaseTask, Task} from "../domain/Task"

export class LocalStorageTaskRepository implements ITaskRepository{
    async getAllTask(){
        const taskString = localStorage.getItem("tasks");
        
        if(!taskString){
            return [];
        }

        const tasks: Task[] = JSON.parse(taskString);
        return tasks;
    }

    async saveTask(task: BaseTask){
        const tasks = await this.getAllTask();

        const newTask = {
            ...task,
            id: crypto.randomUUID()
        }

        tasks.push(newTask);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        return newTask;
    }

    async removeTask(id: string){
         const tasks = await this.getAllTask();
        
         const newTasks = tasks.filter(task => task.id != id);

         localStorage.setItem("tasks", JSON.stringify(newTasks));

    }

    async updateTask(task: Task){
        const tasks = await this.getAllTask();

        const newTasks = tasks.map(t => t.id == task.id ? task: t);

        localStorage.setItem("tasks", JSON.stringify(newTasks));

        return task;

    }
}