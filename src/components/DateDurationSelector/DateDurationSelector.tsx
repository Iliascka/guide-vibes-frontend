import "./DateDurationSelector.css"
import { DatePicker } from "../DatePicker/DatePicker";
import { DurationSelector } from "../DurationSelector/DurationSelector";

export function DateDurationSelector() {
    return <section className="date-selector">
        <DatePicker/>
        <DateDurationSelector/>
    </section>
}