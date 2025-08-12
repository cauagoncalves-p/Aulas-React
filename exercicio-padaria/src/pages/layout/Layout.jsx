import { Link, Outlet } from "react-router-dom"

const Layout = () =>{
    return(
        <div>
             <>
            <nav>
                <ul>
                    <li>
                     <Link to="/">Home</Link>
                    </li>
                    <li>
                     <Link to="/alimento">Alimentos</Link>
                    </li>
                    <li>
                     <Link to="/bebidas">bebidas</Link>
                    </li>
                    <li>
                     <Link to="/cuidados">cuidados</Link>
                    </li>
                    <li>
                     <Link to="/itensdomesticos">Itens domesticos</Link>
                    </li>
                    <li>
                     <Link to="/maisvendidos">Mais vendidos</Link>
                    </li>
                    <li>
                     <Link to="/meuspedidos">Meus pedidos</Link>
                    </li>
                    <li>
                     <Link to="/ofertas">Ofertas</Link>
                    </li>
                  
                </ul>
            </nav>
            <Outlet/>
            </>
        </div>
        
    )
}

export default Layout;
