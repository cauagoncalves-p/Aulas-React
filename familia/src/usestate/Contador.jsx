import { useState } from "react"

const Contador = () =>{
    const [contador, setContador] = useState(0);

    return(
        <div>
            <p>Você clicou {contador}</p>
            <button type="button" onClick={() => setContador(contador + 1)}>Clique aqui</button>
        </div>
    )
}

export default Contador;