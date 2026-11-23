import { useState } from "react";

export function Todo() {
    
    const [taskText, setTaskText] = useState("")
    const [task, setTask] = useState([
        "Meso Rregullat e tsx",
        "Kupto dallimin mes Properties dhe state"
    ]);

   

    function handleAddTask(e: React.FormEvent){
        e.preventDefault();
        if(!taskText.trim()) return;
        
        setTask([...task, taskText]);
        setTaskText("");


    }

    function handleDeleteTask(indexToRemove: number) {
        setTask(task.filter((_, index) => index !== indexToRemove))
    }

    return(
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-small">

            <h3 className="text-xl font-bold text-gray-800 mb-4">
                2. Kontrollimi i inputave dhe listave ne menyre dinamike
            </h3>

            <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
                <input type="text" value={taskText} onChange={(e)=>setTaskText(e.target.value)}
                placeholder="Shto nje detyre te re..." className="flex-1 border border-gray-300 rounded-lg
                px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>

                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg
                text-sm font-medium transition">SHTO DETYREN</button>
            </form>

            <ul className="space-y-2">{task.map((task, index)=>( <li key={index} 
            className="flex justify-between items-center bg-gray-50 border border-gray-100 px-4 py-2.5 rounded-lg text-sm">
                <span className="text-gray-700 font-medium">{task}</span>
                <button onClick={()=> handleDeleteTask(index)} 
                className="text-rose-500 hover:text-rose-700 font-semibold text-xs bg-rose-50 hover:bg-rose-100
                px-2.6 py-1 rounded tranistion"></button>
            </li> ))}</ul>


        </div>
    )
}