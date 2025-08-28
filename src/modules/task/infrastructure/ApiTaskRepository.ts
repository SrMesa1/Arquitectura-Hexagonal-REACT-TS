import axios from "axios";
import type { ITaskRepository } from "../domain/ITaskRepository";
import type { BaseTask, Task } from "../domain/Task";

export class ApiTaskRepository implements ITaskRepository{
    async getAllTask(){
        const tasks = await axios.get<Task[]>('https://jsonplaceholder.typicode.com/todos');
        return tasks.data;
    }

    async saveTask(task: BaseTask){
        const newTask = await axios.post<Task>('https://jsonplaceholder.typicode.com/todos', task)
        return newTask.data
    }

    async removeTask(id: string){
        await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`)
    }

    async updateTask(task: Task){
        const newTask = await axios.put<Task>(`https://jsonplaceholder.typicode.com/todos/${task.id}`, task)
        return newTask.data
    }
}