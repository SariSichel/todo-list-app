import { useState } from "react";
import Task from "./Task";
import AddTask from "./AddTask";

export default function TodoList(){

    const [tasks, setTasks] =useState([
        {name:"home work react", code:2, status:"in progress"},
        {name: "project", code: 3, status: "undone"},
        {name: "learn in operating system", code:5, status: "done"}]);
    
    
const addNewTask=(newTask)=>{
    setTasks([...tasks, newTask]);
};

const deleteTaskByCode=(code)=>{
    for(let i=0; i<tasks.length; i++){
        if(tasks[i].code===code){
            setTasks(tasks.toSpliced(i,1));
            break;
        }
    }
}

const changeStatus = (code, newStatus) => {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].code === code) {
            // יוצרים עותק של המשימה עם הסטטוס החדש
            const updatedTask = { ...tasks[i], status: newStatus };
            // מחליפים את המשימה במערך עם העותק החדש
            setTasks(tasks.toSpliced(i, 1, updatedTask));
            break; // אחרי שמצאנו את המשימה, יוצאים מהלולאה
        }
    }
}


    return(
        <>
        {tasks.map(t=>(<Task key={t.code} {...t} onDelete={deleteTaskByCode} onChangeStatus={changeStatus}></Task>))}
        <AddTask onAddTask={addNewTask} ></AddTask>
        </>
    )
}