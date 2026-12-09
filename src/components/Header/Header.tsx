import {NavLink} from "react-router-dom";
import "./Header.css"
import logo from "../../assets/Logo.svg";
import profileIcon from "../../assets/profile-icon.svg";
import {SearchForm} from "../SearchForm/SearchForm";


const isHomePage = false;

export function Header () {
    return( <header className="header">
    <NavLink to="/">
        <img src={logo} alt="guide-vibes-logo" className="header__log" />
    </NavLink>
  
       { !isHomePage && <SearchForm size={"small"}/>}
    
   
    <NavLink to="/">
        <img src={profileIcon} alt="guide-vibes-logo" className="header__log" />
    </NavLink>
    </header>)
   
}