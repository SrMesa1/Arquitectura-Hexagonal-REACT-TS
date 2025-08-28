import { useEffect, useState } from "react";
import type {BaseTask, Task} from "../../modules/task/domain/Task"
import { TaskService } from "../../modules/task/domain/TaskService";
import { ApiTaskRepository } from "../../modules/task/infrastructure/ApiTaskRepository";

//Forma de implementar los servicios
//const localStorageTaskRepository = new LocalStorageTaskRepository();
const apiTaskRepository = new ApiTaskRepository();

//LLamar servicios
//const taskServices = new TaskService(localStorageTaskRepository);
const taskServices = new TaskService(apiTaskRepository);

export const useTask = ()=>{
    const [tasks, setTasks] = useState<Task[]>([])

   const handleCreateTask = (task: BaseTask, currentForm: HTMLFormElement)=>{
    taskServices.saveTask(task).then((task)=>{
                setTasks([...tasks, task])
                currentForm.reset();
            });
   }

    //Eliminar tareas
    const handleRemoveTask = (id: string) =>{
        taskServices.removeTask(id).then(()=>{
            setTasks(tasks.filter((task) => task.id != id))
        });
    }
 
    //Actualizar la tarea
    const handleUpdateTask = (task:Task)=>{
        const updatedTask={...task, completed: !task.completed};
        taskServices.updateTask(updatedTask).then(()=>{
            setTasks(tasks.map(t=>t.id==task.id ? updatedTask:t))
        })
    }

    //para que halla persistecia a la hora de  cargar la pagina
    useEffect(()=>{
        taskServices.getAllTask().then((tasks)=>{
            setTasks(tasks);
        });
    }, []);

    return{
        handleCreateTask,
        handleUpdateTask,
        handleRemoveTask,
        tasks,
    }

}