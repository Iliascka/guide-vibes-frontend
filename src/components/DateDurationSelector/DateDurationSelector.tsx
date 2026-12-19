import "./DateDurationSelector.css"
import { DatePicker } from "../DatePicker/DatePicker";
import { DurationSelector } from "../DurationSelector/DurationSelector";
import modalClose from "../../assets/closeBtnDark.png"



export function DateDurationSelector() {
    return <section className="date-selector">

        <form className="date-selector__form ">
                        <h3 className="date-selector__title-date">Select date</h3>
                        <button className="date-selector__close-btn">
                            <img src={modalClose} alt="close-icon-btn" />
                        </button>
                                  
        <DatePicker navLayout="around"/>
        <span className="date-selector__divider"></span>
          <h3 className="date-selector__title-duration">Select duration</h3>
        <DurationSelector/>
   <button className="date-selector__submit-btn">Confirm</button>
        </form>
    </section>
}