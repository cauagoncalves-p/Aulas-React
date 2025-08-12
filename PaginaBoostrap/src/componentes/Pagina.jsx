import { Button } from "react-bootstrap"
import "../componentes/CSS/style.css"
function Pagina(){
    return(
        <div className="container">
            <h1>Página boostrap</h1>
            <button className="btn btn-outline-primary">Clique aqui</button>
            <Button variant="outline-primary">Clique aqui</Button>
            <a className="bonitinho" href="#">Botão Bonitinho</a>
        </div>
    )
}

export default Pagina