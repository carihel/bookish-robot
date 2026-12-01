import { useState } from "react";
import{BrowserRouter, Route, Routes, Link} from "react-router-dom";
import "./estilos.css";
function Pag0(){
    return(
        <div className="uno">
            <h1>PORTAL NAVIDEÑO</h1>
            <div className="card" style={{width: "10rem;"}}>
                <img src="/img/arbolito.jpg" className="card-img-top" alt="arbol de navidad"/>
                <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>
            <div className="card" style={{width: "18rem;"}}>
                <img src="/img/arbolito.jpg" className="card-img-top" alt="arbol de navidad"/>
                <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        </div>
    )
}

function Pag1(){
    return(
        <div className="dos">
            <h1>esta es lapagina 2</h1>
            <div id="carouselExample" className="carousel slide">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="/img/arbol.jpg" className="d-block w-100" alt="..."/>
                    </div>
                    <div className="carousel-item">
                        <img src="/img/arbolito.jpg" className="d-block w-100" alt="..."/>
                    </div>
                    <div class="carousel-item">
                        <img src="img/arbolnav.jpg" className="d-block w-100" alt="..."/>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                    </button>
             </div>

        </div>
    );
}
function Pag2(){
    return(
        <div className="tres">
            <h1>esta es la pagina 3</h1>
            <div className="container text-center">
                <div className="row">
                    <div className="col">
                        <img src="/img/arbolito.jpg" className="d-block w-100" alt="..."/>
                    </div>
                    <div className="col-6">
                        <img src="/img/arbolito.jpg" className="d-block w-100" alt="..."/>
                    </div>
                    <div className="col">
                        <img src="/img/arbolito.jpg" className="d-block w-100" alt="..."/>
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        <img src="/img/arbolito.jpg" className="d-block w-100" alt="..."/>
                    </div>
                    <div className="col-5">
                        <img src="/img/arbolito.jpg" className="d-block w-100" alt="..."/>
                    </div>
                    <div className="col">
                        <img src="/img/arbolito.jpg" className="d-block w-100" alt="..."/>
                    </div>
                </div>
            </div>
        </div>
    )
}
function Pag3(){
    return(
        <div className="cuatro">
            <h1>esta es la pagina 4</h1>
        </div>
    )
}



 export default function Principal() {
    return(
        
        <div>
           <h1>menu principal</h1>
             <ul>
               <li><Link to="/">option1</Link></li>
               <li><Link to="/pag1">option2</Link></li>
               <li><Link to="/pag2">option3</Link></li>
               <li><Link to="/pag3">option4</Link></li>
             </ul>

            <Routes>
               <Route path="/" element={<Pag0/>}></Route>
               <Route path="/pag1" element={<Pag1/>}></Route>
               <Route path="/pag2" element={<Pag2/>}></Route>
               <Route path="/pag3" element={<Pag3/>}></Route>
            </Routes>
        <footer> helba keila cari choque</footer>
        </div>
        
    );

}