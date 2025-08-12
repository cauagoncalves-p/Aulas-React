import { useState } from "react"

const Pessoa = () =>{
    const [nome, setNome] = useState("Pedro de Alcântara João Carlos Leopoldo Salvador Bibiano Francisco Xavier de Paula Leocádio Miguel Gabriel Rafael Gonzaga");
    const [email, setEmail] = useState("pedro.ajclsbfmgr@gmail.com");
    const [idade, setIdade] = useState("199");
    const [sexo, setSexo] = useState("Masculino");
    const [telefone, setTelefone] = useState("1137373900");

    return (
        <div>
            <h1>Nome: {nome} </h1>
            <p>Email: {email} </p>
            <p>Idade: {idade} anos</p>
            <p>Masculino: {sexo} </p>
            <p>Telefone: {telefone} </p>
        </div>
    )
}

export default Pessoa;