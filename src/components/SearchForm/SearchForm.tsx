import searchIcon from "../../assets/search-icon.svg"
import "./SearchForm.css"

export function SearchForm () {
    return(   
    <form className="search-form">
         <label htmlFor="search-form" className="search-form__label">
             <img className="search-form__icon" src={searchIcon} alt="search-icon" />
        <input
          type="text"
          className="search-form__input"
          id="search-form"
          placeholder="Search for a guide or destination"
          
        />
          <button className="search-form__button" type="submit">Search</button>
      </label>
    
    </form>)
 
}