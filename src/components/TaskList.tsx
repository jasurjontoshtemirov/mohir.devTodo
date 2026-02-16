import type { Task } from "../types/task";

type Props={
    tasks:Task[]
    onToggleComplete:(id:number)=>void
    onDelete:(id:number)=>void
}

export default function TaskList({tasks,onToggleComplete,onDelete}:Props){
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>Hozircha vazifalar yo'q. Yuqorida yangi vazifa qo'shing!</p>
      </div>
    )
  }

  return(
    <div className="task-list">
        {tasks.map((task)=>(
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <h3>{task.description}</h3>
                <p>📅 Deadline: {task.deadline}</p>

                <div className="task-buttons">
                  <button 
                    className={task.completed ? "btn-undo" : "btn-complete"}
                    onClick={()=>onToggleComplete(task.id)}
                  >
                    {task.completed ? "Bekor qilish":"✓ Bajarildi"}
                  </button>
                  <button className="btn-delete" onClick={()=>onDelete(task.id)}>🗑 O'chirish</button>
                </div>
            </div>
        ))}
    </div>
  )
}