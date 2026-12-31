import "./DurationSelector.css";


const durationList = [1,2,3,4,5,6,7,8,9];
    type DurationSelectorProps = {
        selectedDuration:number;
        handleDuration:(item:number) => void;
      }

export function DurationSelector ({handleDuration,selectedDuration}:DurationSelectorProps) {
  
    return(
        <section className="duration">
        <ul className="duration__items">
            {durationList.map((item)=><li onClick={() => handleDuration(item)} key={item} className={`duration__item ${item === selectedDuration ? "duration__item--selected" : ""}`}>
                <span className="duration__item-number">{item}h</span>
                
            </li>)}
        </ul>
        </section>
    )
}