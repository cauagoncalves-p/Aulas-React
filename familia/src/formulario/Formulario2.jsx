import { use, useState } from "react";
import "./style/Formulario2.css";
function Formulario2(){
    const [nome, setNome] = useState("");
    const [sobrenome, setSobrenome] = useState("");
    const [email, setEmail] = useState("");
    const [numero, setNumero] = useState("");
    const [rua, setRua] = useState("");
    const [complemento, setComplemento] = useState("");
    const [cidade, setCidade] = useState("");
    const [estado, setEstado] = useState("");
    const [cep, setCEP] = useState("");

    const [user, setUser] = useState ({});

    function carregaFormulario(e){
        e.preventDefault();
        setUser({
            Nome: nome,
            Sobrenome: sobrenome,
            Email: email,
            Numero: numero, 
            Rua: rua,
            Complemento: complemento,
            Cidade: cidade, 
            Estado: estado, 
            CEP: cep
        })
    }

    return(
        <div className="form">
            <div className="cabecalho">
                <h1>Formulario de cadastro</h1>
                <hr />
            </div>
            <form onSubmit={carregaFormulario}>
                <label htmlFor="nome">Nome: </label>
                <input type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Qual seu nome?"/> <br />

                <label htmlFor="sobrenome">Sobrenome: </label>
                <input type="text" id="sobrenome" value={sobrenome} onChange={(e) => setSobrenome(e.target.value)} placeholder="Qual seu sobrenome?"/> <br />

                <label htmlFor="email">Email: </label>
                <input type="text" id="nome" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Qual seu email?"/> <br />

                <label htmlFor="numero">Numero: </label>
                <input type="text" id="numero" value={numero} onChange={(e) => setNumero(e.target.value)} placeholder="Qual seu numero?"/> <br />

                <label htmlFor="rua">Rua:  </label>
                <input type="text" id="rua" value={rua} onChange={(e) => setRua(e.target.value)} placeholder="Qual sua rua?"/> <br />

                <label htmlFor="complemento">Complemento: </label>
                <input type="text" id="complemento" value={complemento} onChange={(e) => setComplemento(e.target.value)} placeholder="Qual seu complemento?"/> <br />

                <label htmlFor="cidade">Cidade: </label>
                <input type="text" id="cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder="Qual sua cidade?"/> <br />

                <label htmlFor="estado">Entre com seu nome: </label>
                <input type="text" id="estado" value={estado} onChange={(e) => setEstado(e.target.value)} placeholder="Qual seu estado?"/> <br />

                <label htmlFor="cep">CEP: </label>
                <input type="text" id="cep" value={cep} onChange={(e) => setCEP(e.target.value)} placeholder="Qual seu CEP"/> <br />

                <button type="submit">Enviar</button>
            </form>

            <section>
                <span>Nome: {user.Nome}</span><br />
                <span>Sobrenome: {user.Sobrenome}</span> <br />
                <span>Email: {user.Email}</span> <br />
                <span>Numero: {user.Numero}</span> <br />
                <span>Rua: {user.Rua}</span> <br />
                <span>Complemento: {user.Complemento}</span> <br />
                <span>Cidade: {user.Cidade}</span> <br />
                <span>Estado: {user.Estado}</span> <br />
                <span>CEP: {user.CEP}</span><br />
            </section>
        </div>
    )
}


export default Formulario2;