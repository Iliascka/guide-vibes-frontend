import "./TopDestinations.css";
import athensImage from "../../../assets/top-destinations/athens.png";
import santoriniImage from "../../../assets/top-destinations/santorini.png";
import rhodesImage from "../../../assets/top-destinations/rhodes.png";
import creteImage from "../../../assets/top-destinations/crete.png";
import mykonosImage from "../../../assets/top-destinations/mykonos.png";

const destinations = [{location:"Athens",
  image:athensImage,
}, {location:"Santorini",image:santoriniImage}, {location:"Crete",image:creteImage},{ location:"Rhodes",image:rhodesImage}, {location:"Mykonos",image:mykonosImage}];

export function TopDestinations() {
  return (
    <section className="top-destinations-list">
      <h2 className="top-destinations__title">Top Destinations</h2>
      <ul className="top-destinations-list__items">
        {destinations.map((destination) => (
          <li className="top-destinations__item" key={destination.location}>
            <img
              className="top-destinations__image"
              src={destination.image}
              alt={`${destination}, Greece`}
            />
            <h3 className="top-destinations__name">{destination.location}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
}