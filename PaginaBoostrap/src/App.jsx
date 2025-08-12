import { useState } from 'react'
import './App.css'
import Pagina from './componentes/Pagina'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Pagina/>
   </div>
  )
}

export default App
