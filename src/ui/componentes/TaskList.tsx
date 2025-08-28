import type {Task} from "../../modules/task/domain/Task"

interface Props{
    tasks: Task[];
    onRemoveTask: (id: string) => void;
    onUpdateTask:(task: Task) => void;
}

const TaskList = ({tasks, onRemoveTask, onUpdateTask}: Props, ) =>{
    return <div className="grid gap-4 w-full max-w-md">{
            tasks.map(task=>(
                <article key={task.id} className={`p-4 rounded-md bg-blue-500 flex justify-between gap-2 ${task.completed ? "bg-green-500" : "bg-yellow-500"}` }>
                    <h2 className={` text-white font-bold ${task.completed && 'line-through'}`}> {task.title}</h2>
                    <div className="flex items-center gap-2">
                        <input onClick={()=>onUpdateTask(task)} className="h-6 aspect-square cursor-pointer" type="checkbox" checked={task.completed} />
                        <button onClick={()=>onRemoveTask(task.id)}>
                            <svg  
                                xmlns="http://www.w3.org/2000/svg" 
                                width="24" 
                                height="24"  
                                className="fill-current"
                                >
                                <path d="M17 6V4c0-1.1-.9-2-2-2H9c-1.1 0-2 .9-2 2v2H2v2h2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8h2V6zM9 4h6v2H9zM6 20V8h12v12z"></path>
                                <path d="M9 10h2v8H9zM13 10h2v8h-2z"></path>
                            </svg>
                        </button>
                    </div>
                </article>
            ))}
        </div>
};
export default TaskList;