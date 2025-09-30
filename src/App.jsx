import  { useState } from 'react'
import "./App.css"
import { useDispatch, useSelector } from 'react-redux'
import { MdDeleteForever } from 'react-icons/md';
import { addTask, deleteTask } from './Store';
const App = () => {
  const[UserTask, setUserTask] = useState("",)
  const tasks =  useSelector((state) => state.taskReducer.task);
  const dispatch = useDispatch(); 
 
const handleFormSubmit = (e) => {
  e.preventDefault();
  if(UserTask.trim() === "") return;
  dispatch(addTask(UserTask));
  setUserTask(""); // clear input
}


 const handleTaskDelete = (index) => {
    dispatch(deleteTask(index))
 }

  return (
    <div className='container'>
         <div className='todo-app'>
          <h1>To-do List:</h1>
          <div className="row">
            <form  onSubmit={handleFormSubmit}>
              <input type="text" 
              id='input-box' placeholder='Add a new task'
              value={UserTask}
              onChange={(e)=>setUserTask(e.target.value)}
              />
              <button type='submit'>Add Task</button>
            </form>
          </div>
          <ul id='list-container'>
            {tasks.map((currTask, index) =>{
             return (
               <li key={index}>
                <p>
                  {index}:{currTask}
                </p>
                <div>
                  <MdDeleteForever
                  className = 'icon-style'
                  onClick={()=> handleTaskDelete(index)}
                  />
                </div>
              </li>
             )
            })}
          </ul>
          </div>      
    </div>
  )
}

export default App
