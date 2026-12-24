import "./BookingModalFooter.css"

type BookingModalFooterProps = {
hint?:string;
 onCancel: () => void;
  onDone: () => void;
}

export function BookingModalFooter({hint,onCancel,onDone}:BookingModalFooterProps){ 
return (
< div className="booking-modal-footer__container">
      { hint && <p className="booking-page__modal-footer-hint"> {hint}</p>  } 
<div className="booking-modal-footer__box">
    <button type="button" onClick={onCancel} className="booking-modal-footer__cancel-btn">Cancel</button>
    <button type="button" onClick={onDone} className="booking-modal-footer__done-btn">Done</button>
  </div>
 </ div>) 
}