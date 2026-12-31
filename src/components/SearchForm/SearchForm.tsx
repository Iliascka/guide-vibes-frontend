import searchIcon from "../../assets/search-icon.svg"
import { NavLink } from "react-router-dom";
import { useContext } from "react"
import { GuideKeywordSearch } from "../../contexts/GuideKeywordSearch";
import { useNavigate } from "react-router-dom";
import "./SearchForm.css"


export function SearchForm ({size = "default"}:{
  size?:"default" | "small"
}) {

  const navigate = useNavigate();
const {guideKeyword,setGuideKeyword,handleKeyword} = useContext(GuideKeywordSearch)
const handleChange = (evt:React.ChangeEvent<HTMLInputElement>) =>{
  setGuideKeyword(evt.target.value);
}

  const handleSubmit = (evt:React.SubmitEvent<HTMLFormElement>) => {
 evt.preventDefault();
 console.log("Hello first");
 if(!guideKeyword.trim()){
  return;
 }
 console.log("Hello second");
 console.log(guideKeyword);
 handleKeyword(guideKeyword);
 navigate("/guide-results");
  }


  
    return(   
    <form onSubmit={handleSubmit} className={`search-form search-form--${size}`}>
         <label htmlFor="search-form" className="search-form__label">
             <img className={`search-form__icon search-form__icon--${size}`} src={searchIcon} alt="search-icon" />
        <input
         onChange={handleChange}
          type="text"
          name="keyword"
          className={`search-form__input search-form__input--${size}`}
          id="search-form"
          placeholder="Where do your vibes take you?"
          value={guideKeyword}
          
        />
          
      </label>
    
      <button className={`search-form__button search-form__button--${size}` }type="submit">Search</button>
  
    </form>)
 
}