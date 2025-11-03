import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter , Routes , Route} from "react-router-dom"
import Home from './components/Home'
import Edit from './components/Edit'
import Create from './components/Create'


function App() {
  // const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/edit/:id" element={<Edit />}></Route>
      <Route path="/create" element={<Create />}></Route>

    </Routes>
    </BrowserRouter>
    
  )
}

export default App
