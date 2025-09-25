export const randNr=(min, max)=>{
    return Math.floor(Math.random()*(max-min+1))+min
}

import axios from 'axios';

const baseUrl = 'https://todo-sql-w9qp.vercel.app/todos' //'://localhost:8000/'

export const getTodos= async (setTodos)=>{
    const resp = await axios.get(baseUrl)
    setTodos(resp.data)
}
//todo törlése
export const deleteTodo = async (id) =>{
    await axios.delete(`${baseUrl}/${id}`)
}

//új hozzáadása
export const addTodo = async (task)=>{
    await axios.post(baseUrl, {task})
}

//HandleDone
export const doneTodo = async (id)=>{
    await axios.patch(`${baseUrl}/${id}`)
}

//todo összes törlése
export const deleteAllTodo = async ()=>{
    await axios.delete(`${baseUrl}delall`)
}
