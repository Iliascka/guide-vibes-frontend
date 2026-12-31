import "./App.css"
import {Routes,Route} from "react-router-dom";
import {Header} from "../Header/Header"
import { Home } from "../Home/Home";
import { Footer } from "../Footer/Footer";
import { GuideProfilePage } from "../GuideProfilePage/GuideProfilePage";
import { GuideBookingPage } from "../GuideBookingPage/GuideBookingPage";
import { ScrollToTop } from "../ScrollToTop/ScrollToTop";
import { ModalContext } from "../../contexts/ModalContext";
import { GuideKeywordSearch } from "../../contexts/GuideKeywordSearch";
import { MyProfile } from "../Myprofile/MyProfile";
import { useState } from "react";
import { LoginModal } from "../LoginModal/LoginModal"
import { ProfileModal } from "../ProfileModal/ProfileModal"
import { RegisterModal } from "../RegisterModal/RegisterModal"
import { BecomeGuideModal } from "../BecomeGuideModal/BecomeGuideModal"
import { guides } from "../../guideData/guideData";
import { GuideResults } from "../GuideResultsPage/GuideResultsPage";


export function App(){
const [activeModal,setActiveModal] = useState<string>("");
const [guideKeyword,setGuideKeyword] = useState<string>("");
const [submittedGuideKeyword,setSubmittedGuideKeyword] = useState<string>("");

const handleLogin = () => {
  setActiveModal("sign-in");
}
const handleSignUp = () => {
  setActiveModal("sign-up");
}
const handleProfile = () => {
  setActiveModal("edit-profile");
}
const handleBecomeGuide = () => {
  setActiveModal("become-guide");
}
const handleCloseModal = () =>{ 
setActiveModal("");
}

const handleKeyword = (keyword:string) => {
  setSubmittedGuideKeyword(keyword)
};
console.log(submittedGuideKeyword);

  return(<div className="page">
    <ScrollToTop/>
      <GuideKeywordSearch.Provider value={{guideKeyword,submittedGuideKeyword,setGuideKeyword,handleKeyword}}>
     <Header/>
     <ModalContext.Provider value={handleCloseModal} >
     <RegisterModal  isOpen={activeModal==="sign-up"}  onSecondaryButtonClick={handleLogin}/>
     <LoginModal isOpen={activeModal==="sign-in"} onSecondaryButtonClick={handleSignUp}  />
     <ProfileModal  isOpen={activeModal==="edit-profile"}  />
     <BecomeGuideModal  isOpen={activeModal==="become-guide"}  />
     </ModalContext.Provider>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/guide-profile/:id" element={<GuideProfilePage/>}/>
      <Route path="/guide-booking" element={ <GuideBookingPage/>}/>
      <Route path = "/my-profile" element = {<MyProfile handleProfile={handleProfile} handleBecomeGuide={handleBecomeGuide}/>}/>
<Route path = "/guide-results" element = {<GuideResults/>}/>
  
    </Routes>
    </GuideKeywordSearch.Provider> 
        <Footer/>
  </div>)
}

