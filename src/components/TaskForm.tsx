import { useState } from "react";

type Props ={
    onAddTask:(description:string,deadline:string)=>void
}


export default function TaskForm({onAddTask}:Props){
    const [description,setDescription]=useState<string>("")
    const [deadline,setDeadline]=useState<string>("")

    const handleSubmit=(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()

        if(!description.trim() || !deadline){
            alert("Iltimos to'ldiring")
            return
        }
        onAddTask(description,deadline)

        setDescription("")
        setDeadline("")
    }


    return(
        <form onSubmit={handleSubmit}>
            <input type="text"
            placeholder="Vazifa yozing..."
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
            />
            <input type="date"
            value={deadline}
            onChange={(e)=>setDeadline(e.target.value)}
            />
            <button type="submit">Qo'shish</button>
        </form>
    )
}

