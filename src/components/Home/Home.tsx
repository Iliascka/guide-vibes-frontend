import "./Home.css";
import { GuideCardList } from "../GuideCardList/GuideCardList";
import { TopDestinations } from "./TopDestinations/TopDestinations";
import { Inspiration } from "./InspirationCards/InspirationCards";

export function Home(){
    return (
        <main className="home">
            <div className="home__content">
                <TopDestinations/>
                <GuideCardList/>
                <Inspiration/>
            </div>
        </main>
    )
}