import { guides } from "../../guideData/guideData";
    import "./GuideResultsPage.css";
    import { GuideCard } from "../GuideCard/GuideCard";
    import { useContext } from "react";
    import { GuideKeywordSearch } from "../../contexts/GuideKeywordSearch";
    
   export  function GuideResults() {
const {submittedGuideKeyword} = useContext(GuideKeywordSearch);

        return <section className="guide-card-list">
              <h2 className="guide-results__title">Search results for name  - 1 result found</h2>
              <ul className="guide-card-list__items">
            {guides.filter((item)=> item.location === submittedGuideKeyword).map((guide) => <GuideCard key={guide.id} guide={guide}/>)}
              </ul>
              <h2 className="guide-results__footer-text">View More or No more results</h2>
              </section>
    }