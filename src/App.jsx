import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import {Todo} from './components/Todo'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true)

  return (
    <>
      {isLoggedIn && <Todo/>}
    </>
  )
}

export default App
