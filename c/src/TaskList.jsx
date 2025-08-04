import { useState } from "react"

 export const TaskList = () => {
  const [task, setTask] = useState('');
  const [newTask, setNewTask] = useState([]);

  const addTask = () =>{
    if(task.trim() === '') return;
    setNewTask([...newTask, task]);
    setTask('');

  };


  return (
    <>
      <h1>TaskList</h1>
      <input 
        type="text"
        placeholder="Write a new task here..."
        value={task}
        onChange={(event)=> setTask(event.target.value)}
      />

      <button onClick={addTask}>Add task</button>
      <ul>
        {newTask.map((t, index) =>(
          <li key={index}> {t} </li>
        ))}     
      </ul>
    </>
  )
}

