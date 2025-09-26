import React from 'react'
//import { todosData } from '../data'
import { useState } from 'react';
import { Button, ListGroup, ListGroupItem, Spinner } from 'reactstrap';
import { IoCheckmarkDoneCircle } from 'react-icons/io5';
import { FaTrash } from "react-icons/fa"
import { NewTodo } from './NewTodo';
import { TodoSummary } from './TodoSummary';
import { useEffect } from 'react';
import { addTodo, deleteAllTodo, deleteTodo, doneTodo, getTodos } from '../utils';

export const Todo = ({setIsLoggedIn}) => {
  const [todos, setTodos] = useState(null)

  console.log(todos);

  useEffect(() => {
    getTodos(setTodos)
  }, [])



  const handleDelete = async (id) => {
    await deleteTodo(id)//az adatbázisban megtörténik a módosítás
    getTodos(setTodos)
  }

  const handleAdd = async (task) => {
    await addTodo(task)//az adatbázisban megtörténik a módosítás
    getTodos(setTodos)
  }


  const handleDone = async (id) => {
    await doneTodo(id)
    getTodos(setTodos) 
  }

  const handleDeleteAll = async() => {
    await deleteAllTodo()
    getTodos(setTodos)
  }

  return (
    <div style={{ maxWidth: "600px", padding: "1rem", margin: "auto", border: "1px solid red" }}>
      <NewTodo handleAdd={handleAdd} />
      {/*<Button onClick={handleDeleteAll}><FaTrash /></Button>*/}

      <ListGroup>
        {!todos && <Spinner> Loading... </Spinner>}
        {todos && todos.map(obj =>
          <ListGroupItem key={obj.id} className="d-flex justify-content-between">
            <IoCheckmarkDoneCircle style={{ color: obj.completed ? "green" : "red", fontSize: "2rem" }} onClick={() => handleDone(obj.id)} />
            <div style={{ textDecoration: obj.completed ? "line-through" : "none", }}>
              {obj.task}
            </div>
            <FaTrash style={{ color: "red", fontSize: "2rem" }} onClick={() => handleDelete(obj.id)} />
          </ListGroupItem>
        )}

      </ListGroup>
      {todos && <TodoSummary todos={todos}/>}
      <Button style={{position:"fixed", top:"5px"}} onClick={()=>setIsLoggedIn(false)}>Kijelentkezés</Button>

    </div>
  )
}


