import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../layout/Layout"
import Blogs from "../blogs/Blogs"
import Contato from "../contato/Contato"
import Error from "../error/Error"

function Home(){
    return(
        <BrowserRouter>
          <Routes>
                <Route path="/" element={<Layout/>}>
                <Route path="blogs" element={<Blogs/>}/>
                    <Route path="contato" element={<Contato/>}/>
                    <Route path="*" element={<Error/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )  
}  
export default Home;
    
