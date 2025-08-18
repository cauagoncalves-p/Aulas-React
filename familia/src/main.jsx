import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import ExemploEstiloExterno from './exampleCss/ExemploEstiloExterno'
import NavBar from './exampleCss/NavBar,';
import NavBarExample from './ExercicioNavBar/NavBar';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavBarExample/>
  </StrictMode>,
)
