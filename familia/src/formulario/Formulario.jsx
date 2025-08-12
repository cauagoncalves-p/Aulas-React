import { useState } from "react"
import { useFormStatus } from "react-dom";

const Formulario  = () =>{
    const [nome, setNome] = useState("");
    const [senha, setSenha] = useState("");

    const carregaDados = (e) =>{
        e.preventDefault();
        alert(`Seu nome é ${nome} e sua senha é ${senha}`);
    }  

    return(
        <div>
            <form onSubmit={carregaDados} method="post">
                <label htmlFor="nome">Entre com seu nome: </label>
                <input type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)}/>
                <br/>

                <label htmlFor="">Entre com sua senha: </label>
                <input type="passaword" id="senha" value={senha} onChange={(e) => setSenha(e.target.value)}/>
                <br />

                <input type="submit" value={"Cadastrar"}/>
            </form>
        </div>
    )
}

export default Formulario;