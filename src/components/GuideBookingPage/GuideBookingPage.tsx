import "./GuideBookingPage.css";
import guidePhoto from "../../assets/guide-photo.png";
import chevronIcon from "../../assets/booking-icons/chevron-icon.svg";
import dateIcon from "../../assets/booking-icons/date-icon.svg";
import participantsIcon from "../../assets/booking-icons/participants-icon.svg";
import durationIcon from "../../assets/booking-icons/duration-icon.svg";
import { RatingStars } from "../RatingStars/RatingStars";
import { DurationSelector } from "../DurationSelector/DurationSelector";
import {DatePicker} from "../DatePicker/DatePicker";
import modalClose from "../../assets/closeBtnDark.png"


export function GuideBookingPage(){
    return(
  
        <section className="booking-page">
           
            <div className="booking-page__container">
                     {/* <div className="booking-page__date-modal">
                           <h3 className="date-modal__title-date">Select date</h3>
                         <button className="date-modal__close-btn">
                             <img src={modalClose} alt="close-icon-btn" />
                         </button>
                      <DatePicker navLayout="around"/>
                  </div> */}
            {/* <div className="booking-page__duration-modal">
                  <h3 className="date-modal__title-date">Select duration</h3>
                         <button className="date-modal__close-btn">
                             <img src={modalClose} alt="close-icon-btn" />
                         </button>
                <DurationSelector/>
                </div> */}
                <div className="booking-page__header">
                <div className="booking-page__guide-info">
                    <div className="booking-page__guide-profile">
                        <img src={guidePhoto} alt="Nancy" className="booking-page__img
                        " />
                        <p className="booking-page__info">Tour Provided by Nancy
                        </p>
                    </div>  <div className="booking-page__review">
                                <p className="booking-page__review-text">(4) 24 Reviews</p>
                                <RatingStars rating={4} size={26}/>
                            </div>
                </div>
                        
    <div className="booking-page__rate">
                            <p className="booking-page__price">$40</p>
                            <p className="booking-page__price-unit">perhour</p>
                        </div>
                   
                  
</div>
                {/* <div className="booking-page__price-review-box">
                    <div className="booking-page__rate">
                        <p className="booking-page__price">$40</p>
                        <p className="booking-page__price-unit">perhour</p>
                    </div>
                    <div className="booking-page__review">
                        <p className="booking-page__review-text">(4) 24 Reviews</p>
                        <RatingStars rating={4} size={26}/>
                    </div>
                </div> */}
                <div className="booking-page__btns">
                <button className="booking-page__date-button">
                    <img src={dateIcon} alt="" className="booking-page__date-icon" />
                    <span className="booking-page__date-text">Date </span>
                    <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                </button>
                <button className="booking-page__date-button">
                    <img src={durationIcon} alt="" className="booking-page__duration-icon" />
                    <span className="booking-page__date-text">Duration</span>
                    <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                </button>
                <button className="booking-page__participants-button">
                    <img src={participantsIcon} alt="" className="booking-page__participants-icon" />
                    <span className="booking-page__participants-text">Participants</span>
                    <img src={chevronIcon} alt="chevron-icon" className="booking-page__chevron-icon" />
                </button>
                </div>
                <button className="booking-page__submit-btn">Proceed to Payment</button>
                
            </div>
        
            
        </section>
    ) 
}