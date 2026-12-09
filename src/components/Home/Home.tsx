import "./Home.css";
import { GuideCardList } from "../GuideCardList/GuideCardList";
import { TopDestinations } from "./TopDestinations/TopDestinations";
import { Inspiration } from "./InspirationCards/InspirationCards";
import {Hero} from "../Hero/Hero";
export function Home(){
    return (
        <main className="home">
             <Hero/>
            <div className="home__content">
                    
                <TopDestinations/>
                <GuideCardList/>
                <Inspiration/>
            </div>
        </main>
    )
}