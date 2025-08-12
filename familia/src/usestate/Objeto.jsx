import { useState } from "react"

const Objeto = () =>{
    
    const [brand, setBrand] = useState("Ford");
    const [model, setModel] = useState("Mustang");
    const [year, setYear] = useState("1964");
    const [color, setColor] = useState("red")
        
    return (
        <div>
            <h1>Meu carro é um {brand}</h1>
            <p> Ele é {color} e o modelo dele é um {model} de {year}</p>
        </div>
    )
}
    
export default Objeto;