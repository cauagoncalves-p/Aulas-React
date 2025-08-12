import { useState } from "react"

const useStateEX = () =>{
    const [color, setColor] = useState("Vermelho");

    return(
        <div>
            <h1>My favorite color is {color}</h1>
            <button type="button" onClick={() => setColor("Azul")}>Botao</button>
        </div>
    )
}


export default useStateEX;