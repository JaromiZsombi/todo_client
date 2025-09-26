import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import {Todo} from './components/Todo'
import {Login} from './components/Login'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)


  return (
    <>
      {isLoggedIn ? <Todo setIsLoggedIn={setIsLoggedIn}/> : <Login setIsLoggedIn={setIsLoggedIn}/>}
    </>
  )
}

export default App
