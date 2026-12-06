import "./GuideCardList.css";
import { GuideCard } from "../GuideCard/GuideCard";

    export function GuideCardList(){
    return (
        <section className="guide-card-list">
            <h2 className="guide-card-list__title">Guides</h2>
        <ul className="guide-card-list__items">
           
<GuideCard/>
<GuideCard/>
<GuideCard/>
<GuideCard/>

        </ul>
        </section>
    )
}