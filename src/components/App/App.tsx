import "./App.css"
import {Routes,Route} from "react-router-dom";
import {Header} from "../Header/Header"
import {Hero} from "../Hero/Hero";
import { Home } from "../Home/Home";



export function App(){
  return(<div className="page">
     <Header/>
     <Hero/>
     <Home/>


    <Routes>
     
      {/* <Route path="/" element={<Home/>}/> */}
    </Routes>
  </div>)
}

