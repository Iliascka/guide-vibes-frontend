import "./TopDestinations.css";
import athensImage from "../../../assets/athens.png";

const destinations = ["Athens", "Santorini", "Crete", "Rhodes", "Mykonos"];

export function TopDestinations() {
  return (
    <section className="top-destinations-list">
      <h2 className="top-destinations__title">Top Destinations</h2>
      <ul className="top-destinations-list__items">
        {destinations.map((destination) => (
          <li className="top-destinations__item" key={destination}>
            <img
              className="top-destinations__image"
              src={athensImage}
              alt={`${destination}, Greece`}
            />
            <h3 className="top-destinations__name">{destination}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}