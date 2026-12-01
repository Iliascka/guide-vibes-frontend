import "./Hero.css";
import {SearchForm} from "../SearchForm/SearchForm";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <div className="hero__content-text">
  <h1 className="hero__title">Go beyond the expected</h1>
      <p className="hero__body">
        Travel with those who know the place by heart
      </p>
        </div>
           <SearchForm/>
      </div>
    </section>
  );
}
