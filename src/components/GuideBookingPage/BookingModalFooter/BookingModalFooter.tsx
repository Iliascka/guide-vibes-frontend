import "./BookingModalFooter.css"

type BookingModalFooterProps = {
hint?:string;
disabled: boolean;
 onCancel: () => void;
  onDone: () => void;
}

export function BookingModalFooter({hint,disabled,onCancel,onDone}:BookingModalFooterProps){ 
return (
< div className="booking-modal-footer__container">
      { hint && <p className="booking-page__modal-footer-hint"> {hint}</p>  } 
<div className="booking-modal-footer__box">
    <button type="button" onClick={onCancel} className="booking-modal-footer__cancel-btn">Cancel</button>
    <button disabled={disabled}  type="button" onClick={onDone} className={`booking-modal-footer__done-btn ${disabled ? "booking-modal-footer__done-btn--disabled" : ""}`}>Confirm</button>
  </div>
 </ div>) 
}