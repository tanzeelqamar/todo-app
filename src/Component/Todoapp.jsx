import React, { useState } from 'react'
import style from './Todoapp.module.css'

const Todoapp = () => {
    const [todos, setTodos] = useState([])
    const [input, setInput] = useState('')

    const addTodo = ()=>{
        if(!input.trim())
            return
        setTodos([...todos, 
            {id: Date.now(),
            text: input,
            completed: false
        }])
        setInput('')
    }


    const deleteTodo = (id) =>{
        setTodos(todos.filter((todo)=> todo.id !== id))
    }

    const toggleTodo = (id)=>{
        setTodos(
            todos.map((todo)=>todo.id === id ? {
                ...todo,
                completed: !todo.completed
            }: todo )
        )
    }


  return (
    <div className={style.container}>
      <h1>My ToDo App</h1>

      <div className={style.inputContainer}>
        <input type='text' value = {input} onChange={(e)=>
            setInput(e.target.value)
        } placeholder='Enter Task Here' className={style.input}/>

<button onClick={addTodo} className={style.addBtn}>Add</button>
      </div>

      <ul className={style.list}>
  {todos.map((todo)=>(
    <li key={todo.id} className={`${style.todo} ${todo.completed ? style.completed : ""}`}>

        <span onClick={()=> toggleTodo(todo.id)}>{todo.text}</span>

        <button onClick={()=>deleteTodo(todo.id)} className={style.deleteBtn}>Delete</button>
    </li>
  ))}
      </ul>
    </div>
  )
}

export default Todoapp
