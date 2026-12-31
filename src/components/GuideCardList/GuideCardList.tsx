import "./GuideCardList.css";
import { guides } from "../../guideData/guideData";
import { GuideCard } from "../GuideCard/GuideCard";


    export function GuideCardList(){
    return (
        <section className="guide-card-list">
            <h2 className="guide-card-list__title">Guides</h2>
        <ul className="guide-card-list__items">
          {guides.map((guide)=> <GuideCard key={guide.id} guide={guide}/>)} 



        </ul>
        </section>
    )
}