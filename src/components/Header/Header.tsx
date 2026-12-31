import {NavLink,useLocation} from "react-router-dom";
import "./Header.css"
import logo from "../../assets/Logo.svg";
import profileIcon from "../../assets/profile-icon.svg";
import {SearchForm} from "../SearchForm/SearchForm";
import {useState} from "react";



export function Header () {
    
const [isLoggedIn,setIsLoggedIn] = useState<boolean>(true);
const location = useLocation();
const isHomePage = location.pathname === "/";

    return( <header className="header">
    <NavLink to="/"> 
   <img src={logo} alt="guide-vibes-logo" className="header__logo" />
    </NavLink>
  
       { !isHomePage && <SearchForm size={"small"}/>}
    
   
    <NavLink to="/my-profile">
  {    isLoggedIn ? <button className="header__sign-in-btn">Sign in</button>  : <img src={profileIcon} alt="guide-vibes-logo" className="header__sign-in-icon" />}
    </NavLink>
    </header>)
   
}