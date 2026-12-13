import { useState,useEffect } from "react"
import "./Todo.css"
import  AddTodo from "./AddTodo.jsx"

function todo() {
     const [todo, setTodo] = useState(() => {
        const savedTodo = localStorage.getItem("myTodos");

        return savedTodo
            ? JSON.parse(savedTodo)
            : {
                pending: [],
                inProcess: [],
                done: []
            };
    });

    
    useEffect(() => {
        localStorage.setItem("myTodos", JSON.stringify(todo));
    }, [todo]);
    
 let Start = (index) => {
    setTodo((prev) => {
        const task = prev.pending[index];

        return {
            ...prev,
            pending: prev.pending.filter((_, i) => i !== index),
            inProcess: [...prev.inProcess, task]
        };
    });
};

let done = (index)=>{
        setTodo((prev) => {
        const task = prev.inProcess[index];

        return {
            ...prev,
            inProcess: prev.inProcess.filter((_, i) => i !== index),
            done: [...prev.done, task]
        };
    });
};

let del = (pro,index)=>{
        setTodo((prev) => {
        return {
            ...prev,
            [pro]: prev[pro].filter((_, i) => i !== index),
           
        };
    });
}

  return (
    <>
    <AddTodo Todo={(e)=>{ setTodo((todo)=>({...todo,pending:[...todo.pending,e]})) }} />
 
    <div className="main">
        
        <div className="cont">
        <h3>TODO LIST</h3>

    {todo.pending.map((item,key)=>(
    <div key={key} className="todo-card">
    <div className="todo-header">
        <h3>{item.tital}</h3>
        <span className="status">Pending</span>
    </div>

    <p>{item.dis}</p>
    <p>{item.date}</p>

    <div className="todo-actions">
        <button className="start-btn" onClick={()=>Start(key)}>Start</button>
        <button className="delete-btn" onClick={()=>del("pending",key)}>Delete</button>
    </div>
</div>))}
        

        </div>
        <div className="cont">
        <h3>IN Process</h3>
     {todo.inProcess.map((item,key)=>(
    <div key={key} className="todo-card">
    <div className="todo-header">
        <h3>{item.tital}</h3>
        <span className="status">InProcess</span>
    </div>

    <p>{item.dis}</p>
    <p>{item.date}</p>

    <div className="todo-actions">
        <button className="start-btn" onClick={()=>done(key)}>Done</button>
        <button className="delete-btn" onClick={()=>del("inProcess",key)}>Delete</button>
    </div>
</div>))}
        </div>
        <div className="cont">

        <h3>DONE</h3>
          {todo.done.map((item,key)=>(
    <div key={key} className="todo-card">
    <div className="todo-header">
        <h3>{item.tital}</h3>
        <span className="status" style={{color:"green",background:"#c5f5ba"}}>DONE</span>
    </div>

    <p>{item.dis}</p>
    <p>{item.date}</p>

    <div className="todo-actions">
       
        <button className="delete-btn" onClick={()=>del("done",key)}>Delete</button>
    </div>
</div>))}
        </div>

    </div>
    </>
  )
}

export default todo