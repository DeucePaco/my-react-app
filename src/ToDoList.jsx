import React, {useState} from "react";


function ToDoList() {

    const [task, setTasks] = useState(["Wake Up", "Take Bath", "Go to School"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event){
        setNewTask(event.target.value)
    }
    function addTask(){
        /*if(newTask.trim() !== "" {
                setTasks(t => [...t, newTask]);
                setNewTask("");
        })*/
        if (!newTask.trim()) return;


        setTasks(task => [...task, newTask]);
        setNewTask("");
    }
    function deleteTask(index){
        const updatetask = task.filter((_, i) => i !== index);
        setTask(updatetask); 
        
        /*setTasks(task.filter((element, i) => i !==index))*/

    }
    function moveTaskUp(index){
        if (index > 0) {
            const updatetask = [...task];
            [updatetask[index], updatetask[index - 1]] = 
            [updatetask[index - 1], updatetask[index]]
            setTasks(updatetask);
        }

    }
    function moveTaskDown(index){
        if (index < task.length - 1) {
            const updatetask = [...task];
            [updatetask[index], updatetask[index + 1]] = 
            [updatetask[index + 1], updatetask[index]]
            setTasks(updatetask);
        }

    }

    return (
        <div className="to-do-list">
            <h1>To-Do-List</h1>

            <div>
                <input type="text"  
                        placeholder="Enter a task ..." 
                        value={newTask} 
                        onChange={handleInputChange}/>
                <button className="add-button" onClick={addTask}>
                    Add
                </button>
            </div>

            <ol>
                {task.map((task, index) =>
                    <li key={index}>
                        <span className="text"> {task} </span>
                        <button className="delete-button" onClick={() => deleteTask(index)}>
                            X
                        </button>
                        <button className="move-button" onClick={() => moveTaskUp(index)}>
                            ⬆
                        </button>
                        <button className="move-button" onClick={() => moveTaskDown(index)}>
                            ⬇
                        </button>
                    </li>)}
            </ol>
        </div>

        
    )
}




export default ToDoList;