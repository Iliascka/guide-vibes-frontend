import "./BookingModalFooter.css"

type BookingModalFooterProps = {
hint:string;
 onCancel: () => void;
  onDone: () => void;
}

export function BookingModalFooter({hint,onCancel,onDone}:BookingModalFooterProps){ 
return (
< div className="booking-modal-footer__container">
        <p className="booking-page__modal-footer-hint"> {hint}</p>   
<div className="booking-modal-footer__box">
    <button className="booking-modal-footer__cancel-btn">Cancel</button>
    <button className="booking-modal-footer__done-btn">Done</button>
  </div>
 </ div>) 
}