import "./GuideCard.css";
import locationIcon from "../../assets/location-icon.svg";
import globeIcon from "../../assets/globe-icon.svg";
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
  variant?: "default" | "profile";
}



export function GuideCard({guide,variant="default",}:GuideCardProps) {
  return (
<li className={`guide-card guide-card--${variant}`}>

        <img
          src={guide.cover}
          alt="cover-image"
          className={`guide-card__cover guide-card__cover--${variant} `}
        />

        <header className={`guide-card__header guide-card__header--${variant} `}>
          <img
            src={guide.profilePhoto}
            alt="Nancy, local guide"
            className={`guide-card__photo guide-card__photo--${variant}`}
          />

          <h3 className={`guide-card__name guide-card__name--${variant}`}>{guide.name}</h3>
    {   variant === "profile" &&   <button className="guide-card__review-btn guide-card__review-btn--profile">Leave A Review</button>}
        </header>

        <div className={`guide-card__container guide-card__container--${variant}`}>
          <div className={`guide-card__info guide-card__info--${variant}`}>
            <div className={`guide-card__location guide-card__location--${variant}`}>
              <div className={`guide-card__location-top guide-card__location-top--${variant}`}>
                <img
                  src={locationIcon}
                  alt="location-icon"
                  className={`guide-card__location-icon guide-card__location-icon--${variant}`}
                />
                <p className={`guide-card__location-text guide-card__location-text--${variant}`}>{guide.location}</p>
              </div>

              <div className={`guide-card__location-bottom guide-card__location-bottom--${variant}`}>
                <img
                  src={globeIcon}
                  alt="globe-icon"
                  className={`guide-card__globe-icon guide-card__globe-icon--${variant}`}
                />
                <p className={`guide-card__globe-text guide-card__globe-text--${variant}`}>
                   {guide.languages.map((item)=>item).join(", ")}
                </p>
              </div>
            </div>

            <div className="guide-card__rating">
              <div className="guide-card__review-header">
                <p className={`guide-card__rate guide-card__rate--${variant}`}>(0)</p>
                <p className={`guide-card__reviews guide-card__reviews--${variant}`}>24 Reviews</p>
              </div>

              <img
                src={reviewStars}
                alt=""
                className={`guide-card__review-stars guide-card__review-stars--${variant}`}
              />
            </div>
          </div>

          <p className={`guide-card__description guide-card__description--${variant}`}>
           {guide.description}
          </p>

          <footer className="guide-card__footer">
            <p className={`guide-card__footer-text guide-card__footer-text--${variant}`}>
              From <br />
              €{guide.hourlyRate.toFixed(2)}/hour
            </p>

            <button
              type="button"
              className={`guide-card__booking-btn guide-card__booking-btn--${variant}`}
            >
              Book Now
            </button>
          </footer>
        </div>
     
    </li>

  );
}
