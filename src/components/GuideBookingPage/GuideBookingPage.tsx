import "./GuideBookingPage.css";
import guidePhoto from "../../assets/guide-photo.png";
import chevronIcon from "../../assets/booking-icons/chevron-icon.svg";

export function GuideBookingPage(){
    return(
        <section className="booking-page">
            <div className="booking-page__container">
                <div className="booking-page__header">'
                <img src={guidePhoto} alt="Nancy" className="booking-page__img
                " />
                <p className="booking-page__info">Tour Provided by Nancy 
</p>
                </div>
                <div className="booking-page__price-review-box">
                    <div className="booking-page__rate">
                        <p className="booking-page__price">$40</p>
                        <p className="booking-page__price-unit">perhour</p>
                    </div>
                    <div className="booking-page__review">
                        <p className="booking-page__review-text">(4) 24 Reviews</p>
                    </div>
                </div>
                <div className="booking-page__btns">
                <button className="booking-page__date-button">
                    <img src="" alt="" className="booking-page__date-icon" />
                    <span className="booking-page__date-text"></span>
                    <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                </button>
                <button className="booking-page__participants-button">
                    <img src="" alt="" className="booking-page__participants-icon" />
                    <span className="booking-page__participants-text"></span>
                    <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                </button>
                </div>
                <button className="booking-page__submit-btn">Proceed to Payment</button>
            </div>
        </section>
    ) 
}