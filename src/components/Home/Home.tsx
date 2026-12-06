import "./Home.css";
import { GuideCardList } from "../GuideCardList/GuideCardList";

export function Home(){
    return (
        <section className="home">
            <div className="home__content">
                <GuideCardList/>
            </div>
        </section>
    )
}