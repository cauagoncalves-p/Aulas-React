import { useState } from "react"

const Hambuger = () =>{
    const [nome, setNome] = useState("X-Tudo");
    const [preco, setPreco] = useState("29,99");
    const [quantidade, setQuantidade] = useState("10");
    const [dataEntrega, setdataEntrega] = useState("04/08/2025");
    const [Validade, setValidade] = useState("")

    return(
        <div>
            <h1>Hamburguer: {nome}</h1>
            <p>Preço: {preco}</p>
            <p>Quantidade: {quantidade}</p>
            <p>Data de entrega: {dataEntrega}</p>
            <p>Validade: {Validade}</p>
        </div>
    )
}

export default Hambuger;