import activityImage from "../../../assets/activity-image.png"
import localFood from "../../../assets/local-food.png"
import "./InspirationCards.css"
const inspirationCards = [
        {image:activityImage,
        name:"Explore Activities"
        },
        {image:localFood,
        name:"Taste Local Flavors"
        }
    ]

export function Inspiration(){
    

    return(
        <section className="inspiration-list">
            <h2 className="inspiration__title">Inspiration</h2>
            <ul className="inspiration-list__items">
               { inspirationCards.map((item)=>{
                    return <li key={item.name} className="inspiration-list__card">
                        <img src={item.image} alt="" className="inspiration-list__img" />
                        <button className="inspiration-list__btn">{item.name}</button>
                    </li>
                })}
            </ul>
        </section>
    )
}