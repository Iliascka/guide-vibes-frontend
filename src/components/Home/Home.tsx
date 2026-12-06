import "./Home.css";
import { GuideCardList } from "../GuideCardList/GuideCardList";
import { TopTourCard } from "./TopTourCard/TopTourCard";

export function Home(){
    return (
        <section className="home">
            <div className="home__content">
                <TopTourCard/>
                <GuideCardList/>
            </div>
        </section>
    )
}