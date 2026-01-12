import { useState } from "react";
import Dialog from "./Dialog";

export default function AddTask({onAddTask}){

const[add ,setAdd]=useState(false);
    const[tempTask, setTempTask]=useState({
        name:"",
        code:0,
        status:""
        })



    const onChangeTask=(ev)=>{
   setTempTask({ ...tempTask, name: ev.target.value });
    };

    const onChangeStatus=(ev)=>{
          setTempTask({ ...tempTask, status: ev.target.value });
    };

    const handleSubmit=(ev)=>{
        ev.preventDefault();
        setAdd(true);
 

    };

    const onFinalAddTask=()=>{
       onAddTask({...tempTask, code: Date.now()});
        setTempTask({name:"", code:0, status:""});
        setAdd(false);
    }

  return (
    <>

    
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">enter task name:</label>
            <input type="text" name='task' id='task' value={tempTask.name} onChange={onChangeTask}/>
            
            <br></br>
            
            <label htmlFor="status">enter task status:</label>
            <input type="text" name='status' id='status' value={tempTask.status} onChange={onChangeStatus}/>
            
            <br></br>
            
            <button type="submit">add task</button>
        </form>
        {add && <Dialog color="green" onClose={()=>setAdd(false)}>
            <h1>add task</h1>
            <h3>are you sure you want to add this task?</h3>
            <button onClick={()=>setAdd(false)}>cancel</button>
            <button onClick={onFinalAddTask}>add</button>
        </Dialog>}
        
    </>
  )
}