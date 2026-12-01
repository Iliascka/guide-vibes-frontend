import searchIcon from "../../assets/search-icon.svg"

export function SearchForm () {
    return(   <form action="" className="search-form">
        <img className="search-form__icon" src={searchIcon} alt="search-icon" />
         <label htmlFor="search-form" className="search-form__label">
        <input
          type="text"
          className="search-form__input"
          id="search-form"
          placeholder="Search for a guide or destination"
          
        />
      </label>
      <button className="search-form__button" type="submit">Search</button>
    </form>)
 
}