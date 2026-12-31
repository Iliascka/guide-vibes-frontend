import "./ParticipantSelector.css"
import { useState } from "react";
import adultIcon from "../../assets//booking-icons/adult-icon.svg"
import childIcon from "../../assets//booking-icons/child-icon.svg"


export type GuestHandlerParams = {
  guest: "adults" | "children";
  oper: "plus" | "minus";
};


type ParticipantSelectorParams = {
  selectorTotal:string;
  guests:Record<string,number>
  handleGuests:(params:GuestHandlerParams) => void;
  selectedAdults:string;
 selectedChildren:string;


}
export function ParticipantSelector ({selectorTotal,
  guests,
handleGuests,
selectedAdults,
selectedChildren}:ParticipantSelectorParams){

  return (
  <section className="participant-selector">
    <div className="participant-selector__total">
      {selectorTotal}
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
         <button onClick={() => handleGuests({guest:"adults",oper:"minus"})} className="participant-selector__counter-btn">-</button>
          <span className={`participant-selector__counter-text ${selectedAdults ? selectedAdults : ""}`} >{guests.adults}</span>
          <button onClick={() => handleGuests({guest:"adults",oper:"plus"})} className="participant-selector__counter-btn">+</button>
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
          <button onClick={() => handleGuests({guest:"children",oper:"minus"})} className="participant-selector__counter-btn">-</button>
          <span className={`participant-selector__counter-text ${selectedChildren ? selectedChildren : ""}`}>{guests.children}</span>
          <button onClick={() => handleGuests({guest:"children",oper:"plus"})} className="participant-selector__counter-btn">+</button>
        </div>
      </div>
    </div>

  </section>
);
}