
import "./GuideCard.css";

import locationIcon from "../../assets/location-icon.svg";
import globeIcon from "../../assets/globe-icon.svg";
import guidePhoto from "../../assets/guide-photo.png";
import guideCover from "../../assets/guide-cover.png";
import reviewStars from "../../assets/review-stars.svg";

export function GuideCard() {
  return (
    <li className="guide-card">
      <article>
        <img
          src={guideCover}
          alt=""
          className="guide-card__cover"
        />

        <header className="guide-card__header">
          <img
            src={guidePhoto}
            alt="Nancy, local guide"
            className="guide-card__photo"
          />

          <h3 className="guide-card__name">Nancy</h3>
        </header>

        <div className="guide-card__container">
          <div className="guide-card__info">
            <div className="guide-card__location">
              <div className="guide-card__location-top">
                <img
                  src={locationIcon}
                  alt=""
                  className="guide-card__location-icon"
                />
                <p className="guide-card__location-text">Athens</p>
              </div>

              <div className="guide-card__location-bottom">
                <img
                  src={globeIcon}
                  alt=""
                  className="guide-card__globe-icon"
                />
                <p className="guide-card__globe-text">
                  English, Greek
                </p>
              </div>
            </div>

            <div className="guide-card__rating">
              <div className="guide-card__review-header">
                <p className="guide-card__rate">(0)</p>
                <p className="guide-card__reviews">24 Reviews</p>
              </div>

              <img
                src={reviewStars}
                alt=""
                className="guide-card__review-stars"
              />
            </div>
          </div>

          <p className="guide-card__description">
            I keep things simple: good company, cool places, and some fun
            along the way.
          </p>

          <footer className="guide-card__footer">
            <p className="guide-card__footer-text">
              From <br />
              €40.00/hour
            </p>

            <button
              type="button"
              className="guide-card__booking-btn"
            >
              Book Now
            </button>
          </footer>
        </div>
      </article>
    </li>
  );
}
