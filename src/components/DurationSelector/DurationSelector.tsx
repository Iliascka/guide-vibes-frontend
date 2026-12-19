import "./DurationSelector.css";
import { useState } from "react";

const durationList = [1,2,3,4,5,6,7,8,9];


export function DurationSelector () {
    const [selectedDuration,setSelectedDuration] = useState(0);
    const handleDuration = (item:number) => {
        setSelectedDuration(item)
    };
    return(
        <section className="duration">
        <ul className="duration__items">
            {durationList.map((item)=><li onClick={() => handleDuration(item)} key={item} className={`duration__item ${item === selectedDuration ? "duration__item--selected" : ""}`}>
                <span className="duration__item-number">{item}h</span>
                {/* <span className="duration__item-text">h</span> */}
            </li>)}
        </ul>
        </section>
    )
}