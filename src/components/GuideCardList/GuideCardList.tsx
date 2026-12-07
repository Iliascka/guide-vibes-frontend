import "./GuideCardList.css";
import { GuideCard } from "../GuideCard/GuideCard";
import type {Guide} from "../GuideCard/GuideCard"

const nancy: Guide = {name:"Nancy",location:"Athens",
  description:"I keep things simple: good company, cool places, and some fun along the way.",
  hourlyRate:40,
  languages:["English","Spanish"],
  cover:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGZNqMB2cz3EPbvGGQRVQ9ihHBHvU7MzukKW4BbnLxrvt160SJ3LgtrfyX&s=10",
  profilePhoto:"https://images.unsplash.com/photo-1739133783169-364d7fc3d77a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
}

    export function GuideCardList(){
    return (
        <section className="guide-card-list">
            <h2 className="guide-card-list__title">Guides</h2>
        <ul className="guide-card-list__items">
           
<GuideCard guide={nancy} />
<GuideCard guide={nancy} />
<GuideCard guide={nancy} />
<GuideCard guide={nancy} />

        </ul>
        </section>
    )
}