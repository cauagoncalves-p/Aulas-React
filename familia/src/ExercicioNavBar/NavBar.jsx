import "./navBar.css"
function NavBarExample(){
    return(
       <nav className="navbar">
        <div className="navbar-div">
            <div className="navbar-left">
                <a href="/" className="logo"> 
                    Home
                </a>
            </div>

            <div className="navbar-center">
                <ul className="nav-links">
                    <li><a href="/inicio">Inicio</a></li>
                    <li><a href="/produtos">Produtos</a></li>
                    <li><a href="/planos">Planos</a></li>
                    <li><a href="/contatos">Contatos</a></li>
                </ul>

                <button className="button-start">Começar</button>
            </div>
        </div>
        </nav>
    )
}

export default NavBarExample;