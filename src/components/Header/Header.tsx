import {NavLink,useLoaderData,useLocation} from "react-router-dom";
import "./Header.css"
import logo from "../../assets/Logo.svg";
import profileIcon from "../../assets/profile-icon.svg";
import {SearchForm} from "../SearchForm/SearchForm";


export function Header () {
const location = useLocation();
const isHomePage = location.pathname === "/";
    return( <header className="header">
    <NavLink to="/">
        <img src={logo} alt="guide-vibes-logo" className="header__log" />
    </NavLink>
  
       { !isHomePage && <SearchForm size={"small"}/>}
    
   
    <NavLink to="/guide-profile">
        <img src={profileIcon} alt="guide-vibes-logo" className="header__log" />
    </NavLink>
    </header>)
   
}