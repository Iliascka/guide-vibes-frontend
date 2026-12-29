import "./App.css"
import {Routes,Route} from "react-router-dom";
import {Header} from "../Header/Header"
import { Home } from "../Home/Home";
import { Footer } from "../Footer/Footer";
import { GuideProfilePage } from "../GuideProfilePage/GuideProfilePage";
import { GuideBookingPage } from "../GuideBookingPage/GuideBookingPage";
import { ScrollToTop } from "../ScrollToTop/ScrollToTop";
import { MyProfile } from "../Myprofile/MyProfile";
import { useState } from "react";
import { LoginModal } from "../LoginModal/LoginModal"
import { ProfileModal } from "../ProfileModal/ProfileModal"
import { RegisterModal } from "../RegisterModal/RegisterModal"



export function App(){
const [activeModal,setActiveModal] = useState<string>("");


const handleLogin = () => {
  setActiveModal("sign-in");
}
const handleRegister = () => {
  setActiveModal("sign-up");
}
const handleProfile = () => {
  setActiveModal("edit-profile");
}
const handleCloseModal = () =>{ 
setActiveModal("");
}

  return(<div className="page">
    <ScrollToTop/>
     <Header/>
     {/* <RegisterModal  isOpen={activeModal==="sign-up"} /> */}
     <LoginModal isOpen={activeModal==="sign-in"} onClose={handleCloseModal} />
     {/* <ProfileModal isOpen={activeModal==="edit-profile"} /> */}
     
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/guide-profile/:id" element={<GuideProfilePage/>}/>
      <Route path="/guide-booking" element={ <GuideBookingPage/>}/>
      <Route path = "/my-profile" element = {<MyProfile/>}/>
    </Routes>
        <Footer/>
  </div>)
}

