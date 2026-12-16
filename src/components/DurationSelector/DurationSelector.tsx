import "./DurationSelector.css"

const durationList = [1,2,3,4,5,6,7,8,9];

export function DurationSelector () {
    return(
        <section className="duration">
        <ul className="duration__items">
            {durationList.map((item)=><li key={item} className="duration__item">
                <span className="duration__item-number">{item}</span>
                <span className="duration__item-text">hours</span>
            </li>)}
        </ul>
        </section>
    )
}