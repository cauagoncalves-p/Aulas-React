import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import UseStateEX from './useState/UseState'
import Contador from './usestate/Contador'
import Objeto from './usestate/Objeto'
import Pessoa from './usestate/Pessoa'
import Hambuger from './usestate/Hamburhuer'
import Formulario2 from './formulario/Formulario2'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Formulario2/>
  </StrictMode>,
)
