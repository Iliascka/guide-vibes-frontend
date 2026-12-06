import "./TopTourCard.css";
import athensImage from "../../../assets/athens.png";

const destinations = ["Athens", "Santorini", "Crete", "Rhodes", "Mykonos"];

export function TopTourCard() {
  return (
    <section className="top-tour-card-list">
      <h2 className="top-tour-card__title">Top Destinations</h2>
      <ul className="top-tour-card__list__items">
        {destinations.map((destination) => (
          <li className="top-tour-card__item" key={destination}>
            <img
              className="top-tour-card__image"
              src={athensImage}
              alt={`${destination}, Greece`}
            />
            <h3 className="top-tour-card__name">{destination}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}