import "./Home.css";
import { GuideCardList } from "../GuideCardList/GuideCardList";
import { TopDestinations } from "./TopDestinations/TopDestinations";

export function Home(){
    return (
        <section className="home">
            <div className="home__content">
                <TopDestinations/>
                <GuideCardList/>
            </div>
        </section>
    )
}