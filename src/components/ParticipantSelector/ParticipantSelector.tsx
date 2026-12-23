import "./ParticipantSelector.css"
import { useState } from "react";
import adultIcon from "../../assets//booking-icons/adult-icon.svg"
import childIcon from "../../assets//booking-icons/child-icon.svg"
 


export function ParticipantSelector (){
    const [guests, setGuests] = useState <Record<string,number>>({ adults: 2, children: 0});

 const selectedAdults =  guests.adults > 0 ?  "participant-selector__counter-text--selected" : "";
 const selectedChildren = guests.children > 0 ?  "participant-selector__counter-text--selected" : "";



  return (
  <section className="participant-selector">
    <div className="participant-selector__total">
      {guests.adults + guests.children} guests
    </div>

    <div className="participant-selector__options">
      <div className="participant-selector__item">
        <div className="participant-selector__info-elements">
            <img src={adultIcon} alt="adult-icon" className="participant-selector__icon" />
           
        <div className="participant-selector__info">
           <span className="participant-selector__name">Adults</span>
          <span className="participant-selector__description">13 and over</span>
        </div>
         </div>

        <div className="participant-selector__counter">
          <button className="participant-selector__counter-btn">-</button>
          <span className={`participant-selector__counter-text ${selectedAdults ? selectedAdults : ""}`} >{guests.adults}</span>
          <button className="participant-selector__counter-btn">+</button>
        </div>
      </div>

      <div className="participant-selector__item">
        <div className="participant-selector__info-elements">
            <img src={childIcon} alt="adult-icon" className="participant-selector__icon" />
            <div className="participant-selector__info">
              <span className="participant-selector__name">Children</span>
              <span className="participant-selector__description">2 to 12</span>
            </div>
        </div>

        <div className="participant-selector__counter">
          <button className="participant-selector__counter-btn">-</button>
          <span className={`participant-selector__counter-text ${selectedChildren ? selectedChildren : ""}`}>{guests.children}</span>
          <button className="participant-selector__counter-btn">+</button>
        </div>
      </div>
    </div>

    {/* <p className="participant-selector__hint">
      Up to 6 guests per room.
    </p>            */}
    
    

  </section>
);
}