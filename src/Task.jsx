import { useState } from "react";
import Dialog from "./Dialog";

export default function Task({name="...", code=0, status="incomplete", onDelete, onChangeStatus}){
   const[deleted, setDeleted]=useState(false);
   
 const coloring={
    color: status === "done" ? 'green' : status === "in progress" ? 'orange' : 'red'
   }
   
   
   
    return(
        <>
    <div style={coloring}>{`task: ${name}, task code: ${code}, task status: ${status}`}</div>
   
    <button disabled={status==="done" } onClick={()=>onChangeStatus(code, "done")}>task completed</button>
    <button onClick={()=>setDeleted(true)} >delete task</button>

   {deleted && <Dialog color="red" onClose={()=>setDeleted(false)}>
    <h1>delete task</h1>
    <h3>are you sure you want to delete this task?</h3>
    <button onClick={()=>setDeleted(false)}>cancel</button>
    <button onClick={()=>onDelete(code)}>delete</button>
    </Dialog>}
</>
    )}