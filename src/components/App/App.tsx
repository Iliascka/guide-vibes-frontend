import "./App.css"
import {Routes,Route} from "react-router-dom";
import {Header} from "../Header/Header"
import { Home } from "../Home/Home";
import { Footer } from "../Footer/Footer";
import { GuideProfilePage } from "../GuideProfilePage/GuideProfilePage";
import { GuideBookingPage } from "../GuideBookingPage/GuideBookingPage";
import { ScrollToTop } from "../ScrollToTop/ScrollToTop";
import { MyProfile } from "../Myprofile/MyProfile";


export function App(){

  return(<div className="page">
    <ScrollToTop/>
     <Header/>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/guide-profile/:id" element={<GuideProfilePage/>}/>
      <Route path="/guide-booking" element={ <GuideBookingPage/>}/>
      <Route path = "/my-profile" element = {<MyProfile/>}/>
    </Routes>
        <Footer/>
  </div>)
}

