import searchIcon from "../../assets/search-icon.svg"
import { NavLink } from "react-router-dom";
import "./SearchForm.css"


interface SearchFormProps {
  size?: "default" | "small";
}



export function SearchForm ({size = "default"}:SearchFormProps) {
    return(   
    <form className={`search-form search-form--${size}`}>
         <label htmlFor="search-form" className="search-form__label">
             <img className={`search-form__icon search-form__icon--${size}`} src={searchIcon} alt="search-icon" />
        <input
          type="text"
          className={`search-form__input search-form__input--${size}`}
          id="search-form"
          placeholder="Where do your vibes take you?"
          
        />
          
      </label>
      <NavLink to="guide-results" >
      <button className={`search-form__button search-form__button--${size}` }type="submit">Search</button>
    </NavLink>
    </form>)
 
}