/*Clase que va a recibir la instancia de ITaskRepository(contrato),
no conoce la implemetacion solo conoce las acciones de ITaskRepository(contrato) 
y los implementa indirectamente*/

import type { ITaskRepository } from "./ITaskRepository";
import type { BaseTask } from "./Task";
import type {Task} from "./Task";

export class TaskService implements ITaskRepository{ 
    constructor(private taskRepository: ITaskRepository){}
    
    async getAllTask(){
        return this.taskRepository.getAllTask();
    }

    async saveTask(task: BaseTask){
        return this.taskRepository.saveTask(task)
    }

    async removeTask(id: string){
        return this.taskRepository.removeTask(id);
    }

    async updateTask(task: Task){
        return this.taskRepository.updateTask(task);
    }
}

/*va a ser el orquestador, va utilizar las formas de implementacion 
pero no va a saber como son.*/