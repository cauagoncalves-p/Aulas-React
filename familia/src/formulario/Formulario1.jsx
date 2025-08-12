import { useReducer, useState } from "react";
import Formulario from "./Formulario";

function Formulario1(){
    const [Nome, setNome] = useState("");
    const [Email, setEmail] = useState("");
    const [Idade, setIdade] = useState();

    const [user, setUser] = useState({});

    function carregarUser(e){
        e.preventDefault();
        setUser({
            nome: Nome,
            email: Email, 
            idade: Idade
        })
        setNome("");
        setEmail("");
        setIdade(0)
    }

    return (
        <div>
            <h1>Cadastro de usuarios</h1>
            <form onSubmit={carregarUser} method="get">
                <label htmlFor="nome">Entre com seu nome: </label>
                <input type="text" id="nome" value={Nome} onChange={(e) => setNome(e.target.value)} placeholder="Qual seu nome?"/> <br />

                <label htmlFor="email">Insiria seu email: </label>
                <input type="text" id="email" value={Email} onChange={e => setEmail(e.target.value)} placeholder="Qual seu email?"/> <br />

                <label htmlFor="idade">Quantos anos você tem?</label>
                <input type="number" id="idade" value={Idade} onChange={e => setIdade(e.target.value)} placeholder="Qual sua idade?"/> <br />

                <button type="submit">Enviar</button>
            </form>
            <br/>
            <br/>
            <div>
                <span>Bem vindo: {user.nome}</span><br />
                <span>Email: {user.email}</span><br />
                <span>Idade: {user.idade}</span><br />
            </div>
        </div>
    )
}

export default Formulario1