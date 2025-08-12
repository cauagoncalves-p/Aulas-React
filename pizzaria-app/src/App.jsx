import Primeiro from "./components/Primeiro"
import Segundo from "./components/Segundo"

function App(){
  return (
    <div>
      <Primeiro/>
      <span>Bem-vindo a minha aplicação web</span>
      <Primeiro/>
      <Segundo/>
    </div>
  )
}

export default App