import "./App.css"
import {Routes,Route} from "react-router-dom";
import {Header} from "../Header/Header"

export function App(){
  return(<div className="page">
     <Header/>
    <Routes>
     
      {/* <Route path="/" element={<Home/>}/> */}
    </Routes>
  </div>)
}

