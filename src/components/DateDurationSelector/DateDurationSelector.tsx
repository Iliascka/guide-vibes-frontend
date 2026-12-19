import "./DateDurationSelector.css"
import { DatePicker } from "../DatePicker/DatePicker";
import { DurationSelector } from "../DurationSelector/DurationSelector";



export function DateDurationSelector() {
    return <section className="date-selector">
        <h3 className="date-selector__title-date">Select date</h3>
        <DatePicker navLayout="around"/>
        <span className="date-selector__divider"></span>
          <h3 className="date-selector__title-duration">Select duration</h3>
        <DurationSelector/>
    </section>
}