import "./AddTodo.css"
import { useState } from "react";

function AddTodo({Todo}) {
     let [task,setTask]= useState({
      tital:"",
      dis:"",
      date: new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,})
     });
    
let handleSubmit=(e)=>{
    e.preventDefault();
    Todo(task);
        
        setTask((e)=>({...e,tital:"",dis:""}));
     console.log(task);
}
  return (
<>
   
<form onSubmit={handleSubmit}>
       <div className="add-todo">
    <input
        type="text"
        value={task.tital}
        onChange={(e) => setTask({...task,tital:e.target.value})}
        placeholder="Enter Title"
        required
    />
     <input
        type="text"
        value={task.dis}
        onChange={(e) => setTask({...task,dis:e.target.value})}
        name="dis"
        placeholder="Enter description"
       required
    />

    <button  type="submit">ADD TODO</button>
    </div>
   </form>
 
</>)
}

export default AddTodo