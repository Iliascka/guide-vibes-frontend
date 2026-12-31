import { guides } from "../../guideData/guideData";
    import "./GuideResultsPage.css";
    import { GuideCard } from "../GuideCard/GuideCard";
    import { useContext } from "react";
    import { GuideKeywordSearch } from "../../contexts/GuideKeywordSearch";
    
   export  function GuideResults() {
const {submittedGuideKeyword} = useContext(GuideKeywordSearch);
let keywordTrim = "";
let keywordFinal = "";

if(submittedGuideKeyword.length > 3){
  keywordTrim = submittedGuideKeyword.trim();
keywordFinal =  keywordTrim[0]?.toUpperCase() + keywordTrim.slice(1).toLowerCase();

}

const filteredList =  keywordFinal.length > 3 ? guides.filter((item) => item.location === keywordFinal ) : [];

      return <section className="guide-card-list">
              <h2 className="guide-results__title">Search  for {keywordFinal}  - {filteredList.length} {filteredList.length === 1 ? "result" : "results"} found</h2>
              <ul className="guide-card-list__items">
            {filteredList.map((guide) => <GuideCard key={guide.id} guide={guide}/>)}
              </ul>
              <h2 className="guide-results__footer-text">{`  ${filteredList.length > 6 ?  "View More" : "No more results" }`}</h2>
              </section>
}

  
    