import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../layout/Layout"
import Alimento from "../alimento/Alimento"
import Bebidas from "../bebidas/Bebidas"
import CuidadoPessoais from "../cuidadoPessoais/CuidadoPessoais"
import ItensDomesticos from "../itensDomesticos/ItensDomesticos"
import MaisVendidos from "../maisVendidos/MaisVendidos"
import MeusPedidos from "../meusPedidos/MeusPedidos"
import Ofertas from "../ofertas/Ofertas"

const Home = () =>{
    return(
        <div>
            <h1>Padaria</h1>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout/>}> 
                    <Route path="/alimento" element={<Alimento/>}/> 
                    <Route path="/bebidas" element={<Bebidas/>}/> 
                    <Route path="/cuidados" element={<CuidadoPessoais/>}/> 
                    <Route path="/itensdomesticos" element={<ItensDomesticos/>}/> 
                    <Route path="/maisvendidos" element={<MaisVendidos/>}/> 
                    <Route path="/meuspedidos" element={<MeusPedidos/>}/> 
                    <Route path="/ofertas" element={<Ofertas/>}/> 
                    </Route>
                </Routes>
            </BrowserRouter>
        </div>
    )
}
export default Home;