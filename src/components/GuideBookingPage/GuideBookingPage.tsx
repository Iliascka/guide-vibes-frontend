import "./GuideBookingPage.css";
import guidePhoto from "../../assets/guide-photo.png";
import chevronIcon from "../../assets/booking-icons/chevron-icon.svg";
import dateIcon from "../../assets/booking-icons/date-icon.svg";
import participantsIcon from "../../assets/booking-icons/participants-icon.svg";
import durationIcon from "../../assets/booking-icons/duration-icon.svg";
import { RatingStars } from "../RatingStars/RatingStars";
import { DurationSelector } from "../DurationSelector/DurationSelector";
import { useState } from "react";
import {DateSelector} from "../DateSelector/DateSelector";
import { ParticipantSelector } from "../ParticipantSelector/ParticipantSelector";



export function GuideBookingPage(){
    type PopUpOpenProp = "date" | "duration" | "participants" | ""
    const [activePopUp,setActivePopUp] = useState<PopUpOpenProp>("");
const handleBookingPopUp = (popUp:PopUpOpenProp) => {
  setActivePopUp(popUp);
}
const [selectedDuration,setSelectedDuration] = useState<number>(0);
 const handleDuration = (item:number) => {
        setSelectedDuration(item)
    };
const durationTotal = `${selectedDuration} ${selectedDuration === 1 ? "hour" : 'hours'} `

    return(
  
        <section className="booking-page">
            <div className="booking-page__container">
  
                     <div className={`booking-page__date-modal ${activePopUp === "date" ? "booking-page__date-modal--visible" : ""}`} >
      
                      <DateSelector navLayout="around"/>
                        <div className="booking-page__modal-footer-container">
                                           <div className="booking-page__modal-footer">
    <button className="booking-page__cancel-btn">Cancel</button>
    <button className="booking-page__done-btn">Done</button>
  </div></div>
                  </div>

            <div className={`booking-page__duration-modal ${activePopUp === "duration" ? "booking-page__date-modal--visible" : ""}`}>
    <h2 className="bookin-page__duration-modal-text">{durationTotal}</h2>
                <DurationSelector handleDuration={handleDuration} selectedDuration={selectedDuration}/>
              
             <div className="booking-page__modal-footer-container">
         <p className="booking-page__modal-footer-hint"> Maximum duration: 9 hours.</p> 
               <div className="booking-page__modal-footer">
    <button className="booking-page__cancel-btn">Cancel</button>
    <button className="booking-page__done-btn">Done</button>
  </div>
  </div>
                </div>

                <div className={`booking-page__participant-modal ${activePopUp === "participants" ? "booking-page__date-modal--visible" : ""}`}>
               <ParticipantSelector/>
               <div className="booking-page__modal-footer-container">
         <p className="booking-page__modal-footer-hint"> Up to 6 guests per tour.</p> 
               <div className="booking-page__modal-footer">
    <button className="booking-page__cancel-btn">Cancel</button>
    <button className="booking-page__done-btn">Done</button>
  </div>
  </div>
                </div>

                <div className="booking-page__header">
                    <div className="booking-page__guide-profile">
                              <img src={guidePhoto} alt="Nancy" className="booking-page__img" />
                         <div className="booking-page__rate"> 
                             <p className="booking-page__info">Tour Provided by Nancy
                        </p>
                            <div className="booking-page__price-info">
                                <p className="booking-page__price">$40/</p>
                                <p className="booking-page__price-unit">hour</p>
                            </div>
                            </div>   
                    </div> 
                     <div className="booking-page__review">
                                <p className="booking-page__review-text">(4) 24 Reviews</p>
                                <RatingStars rating={4} size={26} className="booking-page__rating-stars"/>
                          
                </div>
</div>
                <div className="booking-page__btns">
                <button onClick={() => handleBookingPopUp("date")} className="booking-page__date-button">
                    <img src={dateIcon} alt="" className="booking-page__date-icon" />
                    <span className="booking-page__date-text">Date </span>
                    <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                </button>
                <button onClick={() => handleBookingPopUp("duration")} className="booking-page__duration-button">
                    <img src={durationIcon} alt="" className="booking-page__duration-icon" />
                    <span className="booking-page__duration-text">Duration</span>
                    <img src={chevronIcon} alt="" className="booking-page__chevron-icon" />
                </button>
                
                <button onClick={() => handleBookingPopUp("participants")} className="booking-page__participants-button">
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