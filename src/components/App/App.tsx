import "./App.css"
import {Routes,Route} from "react-router-dom";
import {Header} from "../Header/Header"
import { Home } from "../Home/Home";
import {useState} from "react"
import { Footer } from "../Footer/Footer";
import { GuideProfilePage } from "../GuideProfilePage/GuideProfilePage";
import { GuideBookingPage } from "../GuideBookingPage/GuideBookingPage";
import { ScrollToTop } from "../ScrollToTop/ScrollToTop";
// Up to 6 guests per tour.
// Maximum duration: 9 hours.

export function App(){

  return(<div className="page">
    <ScrollToTop/>
     <Header/>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/guide-profile/:id" element={<GuideProfilePage/>}/>
      <Route path="/guide-booking" element={ <GuideBookingPage/>}/>
    </Routes>
        <Footer/>
  </div>)
}

