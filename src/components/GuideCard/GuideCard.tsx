import "./GuideCard.css";
import locationIcon from "../../assets/location-icon.svg";
import globeIcon from "../../assets/globe-icon.svg";
import guidePhoto from "../../assets/guide-photo.png";
import guideCover from "../../assets/guide-cover.png";
import reviewStars from "../../assets/review-stars.svg";


export interface Guide{
  name:string;
  id:number;
  location:string;
  languages:string[];
  description:string;
  hourlyRate:number;
  cover:string;
  profilePhoto:string
}

interface GuideCardProps{
  guide:Guide;
}



export function GuideCard({guide}:GuideCardProps) {
  return (
<li className="guide-card">
      <article>
        <img
          src={guide.cover}
          alt="cover-image"
          className="guide-card__cover"
        />

        <header className="guide-card__header">
          <img
            src={guide.profilePhoto}
            alt="Nancy, local guide"
            className="guide-card__photo"
          />

          <h3 className="guide-card__name">{guide.name}</h3>
        </header>

        <div className="guide-card__container">
          <div className="guide-card__info">
            <div className="guide-card__location">
              <div className="guide-card__location-top">
                <img
                  src={locationIcon}
                  alt="location-icon"
                  className="guide-card__location-icon"
                />
                <p className="guide-card__location-text">{guide.location}</p>
              </div>

              <div className="guide-card__location-bottom">
                <img
                  src={globeIcon}
                  alt="globe-icon"
                  className="guide-card__globe-icon"
                />
                <p className="guide-card__globe-text">
                   {guide.languages.map((item)=>item).join(", ")}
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
           {guide.description}
          </p>

          <footer className="guide-card__footer">
            <p className="guide-card__footer-text">
              From <br />
              €{guide.hourlyRate.toFixed(2)}/hour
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
