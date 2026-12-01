import "./App.css"
import {Routes,Route} from "react-router-dom";
import {Header} from "../Header/Header"
// import {SearchForm} from "../SearchForm/SearchForm";
import {Hero} from "../Hero/Hero";


export function App(){
  return(<div className="page">
     <Header/>
     <Hero/>
     {/* <SearchForm/> */}
    <Routes>
     
      {/* <Route path="/" element={<Home/>}/> */}
    </Routes>
  </div>)
}

