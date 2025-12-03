import React, { useEffect, useState } from 'react';
import './App.css';
import { MdDeleteForever } from "react-icons/md";
import { BsCheckLg } from 'react-icons/bs';
import { FaEdit } from "react-icons/fa";

function App() {
const [isCompleteScreen, setIsCompleteScreen] = useState(false);
const [allTodos, setTodos] = useState([]);
const [newTitle, setNewTitle] = useState('');
const [newDescription, setNewDescription] = useState('');
const [completedTodos, setCompletedTodos] = useState([]);
const [currentEdit,setCurrentEdit]=useState("");
const [currentEditedItem,setCurrentEditedItem]=useState(null);

const handleAddTodo = () => {

  let newTodoItem={
    title: newTitle,
    description: newDescription,
    }

    let updatedTodos=[...allTodos];
    updatedTodos.push(newTodoItem);
    setTodos(updatedTodos);
    localStorage.setItem('todolist', JSON.stringify(updatedTodos));
   };

   const handleDeleteTodo = index => {
    let reducedTodo=[...allTodos];
    reducedTodo.splice(index,1);
        localStorage.setItem('todolist', JSON.stringify(reducedTodo));
        setTodos(reducedTodo);
   };

const handleComplete = index => {
let now=new Date();
let dd=now.getDate();
let mm=now.getMonth()+1;
let yyyy=now.getFullYear();
let h=now.getHours();
let m=now.getMinutes();
let s=now.getSeconds();
let completedOn=`${dd}-${mm}-${yyyy} at ${h}:${m}:${s}`;

let filteredItem={
  ...allTodos[index],
  completedOn: completedOn
};

let updatedCompletedArr=[...completedTodos];
updatedCompletedArr.push(filteredItem);
setCompletedTodos(updatedCompletedArr);
handleDeleteTodo(index);
localStorage.setItem('completedTodos', JSON.stringify(updatedCompletedArr));
}

const handleDeleteCompletedTodo= (index) =>{
   let reducedTodo=[...completedTodos];
    reducedTodo.splice(index,1);
        localStorage.setItem('completedTodos', JSON.stringify(reducedTodo));
        setCompletedTodos(reducedTodo);
}


   useEffect(() => {
    let savedTodos = JSON.parse(localStorage.getItem('todolist'));
    let savedCompletedTodos = JSON.parse(localStorage.getItem('completedTodos'));
    if (savedTodos) {
      setTodos(savedTodos);
    }

    if (savedCompletedTodos) {
      setCompletedTodos(savedCompletedTodos);
    }
  },[]);

  const handleEdit = (ind,item) => {
    setCurrentEdit(ind);
    setCurrentEditedItem(item);
  };
  const handleUpdateTitle = (value) => {
    setCurrentEditedItem((prev)=>{
      return{...prev,title:value};
    });
  };
  const handleUpdateDescription = (value) => {
    setCurrentEditedItem((prev)=>{
      return{...prev,description:value};
    });
  };
  const handleUpdateTodo = () => {
    let newToDo=[...allTodos];
   newToDo[currentEdit]=currentEditedItem;
   setTodos(newToDo);
    localStorage.setItem('todolist', JSON.stringify(newToDo));
      setCurrentEdit(null);
  };

  return (

    <div className="App">
      <h1>My Todos</h1>
      <div className="todo-wrapper">
<div className='todo-input'>
<div className='todo-input-item'>
  <label>Title:</label>
  <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="What needs to be done? " />
</div>
<div className='todo-input-item'>
  <label>Description:</label>
  <input type="text" value={newDescription} onChange={(e) => setNewDescription(e.target.value)} placeholder="What's the task description? " />
</div>
<div className='todo-input-item'>
 <button type="button" onClick={handleAddTodo} className='primaryBtn'>Add </button>
</div>
</div>


<div className='btn-area'>
  <button className={`secondaryBtn ${isCompleteScreen===false && 'active' }`} onClick={()=>setIsCompleteScreen(false)}>Todo</button>
  <button className={`secondaryBtn ${isCompleteScreen===true && 'active' }`} onClick={()=>setIsCompleteScreen(true)}>Completed</button>
</div>
<div className='todo-list'>
  {isCompleteScreen === false && allTodos.map((item, index)=>{
    if (currentEdit===index) {
      return (
<div className="edit_wrapper" key={index}>
  <input placeholder='Updated Title' onChange={(e)=>handleUpdateTitle(e.target.value)}
  value={currentEditedItem.title} />
  <div className="edit_wrapper">
  <textarea placeholder='Updated Title' rows={4} onChange={(e)=>handleUpdateDescription(e.target.value)}
    value={currentEditedItem.description} />
     <button type="button" onClick={handleUpdateTodo} className='primaryBtn'>Update </button>
 </div>
 </div>
 )
    }else{
   return (
    <div className='todo-list-item' key={index}>
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
          <div >
      <BsCheckLg className='check-icon' onClick={()=>handleComplete(index)} title="Complete" />
      <MdDeleteForever className='icon' onClick={()=>handleDeleteTodo(index)} title="Delete"/>
        <FaEdit className="check-icon" onClick={()=>handleEdit(index,item)} title="Edit"/>
          </div>
   
     
    </div>
    )}
  }
        )}
         {isCompleteScreen === true && completedTodos.map((item, index)=>{
    return (
    <div className='todo-list-item' key={index}>
      <div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <p><small>Completed on: {item.completedOn}</small></p>
      </div>   
      <div >
         <MdDeleteForever className='icon' onClick={()=>handleDeleteCompletedTodo(index)} title="Delete"/>
          </div>  
    </div>
    )
  }
        )}
          </div>
    </div>
    </div>
  );
}

export default App;
