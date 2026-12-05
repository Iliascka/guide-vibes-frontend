import "./App.css"
import {Routes,Route} from "react-router-dom";
import {Header} from "../Header/Header"
import {Hero} from "../Hero/Hero";
import { GuideCard } from "../GuideCard/GuideCard";



export function App(){
  return(<div className="page">
     <Header/>
     <Hero/>
     <GuideCard/>


    <Routes>
     
      {/* <Route path="/" element={<Home/>}/> */}
    </Routes>
  </div>)
}

