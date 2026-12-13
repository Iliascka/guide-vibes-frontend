import "./GuideCardList.css";
import { GuideCard } from "../GuideCard/GuideCard";
import type {Guide} from "../GuideCard/GuideCard"

export const guides: Guide[] = [{name:"Nancy",
    id:1,location:"Athens",
  description:"I keep things simple: good company, cool places, and some fun along the way.",
  hourlyRate:40,
  languages:["English","Spanish"],
  cover:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGZNqMB2cz3EPbvGGQRVQ9ihHBHvU7MzukKW4BbnLxrvt160SJ3LgtrfyX&s=10",
  profilePhoto:"https://images.unsplash.com/photo-1739133783169-364d7fc3d77a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
{
    name: "Sofia",
id:2,
    location: "Santorini",
    description:
      "I love sharing the hidden gems of my island, from cozy cafés to beautiful streets and local culture.",
    hourlyRate: 35,
    languages: ["English", "Greek", "French"],
 cover:"https://images.unsplash.com/photo-1563789031959-4c02bcb41319?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  profilePhoto:"https://images.unsplash.com/photo-1663670761152-3b9f3edfdefc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
    name: "James",
    id:3,
    location: "Rhodes",
    description:
      "History, great food, and unforgettable walks. Let me show you Rome through the eyes of a local.History, great food, and unforgettable walks. Let me show you Rome through the eyes of a local.S",
    hourlyRate: 50,
    languages: ["English", "Italian"],
   cover:"https://images.unsplash.com/photo-1563789031959-4c02bcb41319?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  profilePhoto:"https://images.unsplash.com/photo-1600486913747-55e5470d6f40?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  },
  {
  name: "Daniel",
  id:4,
  location: "Crete",
  description:
    "I'm passionate about architecture, local food, and discovering the hidden corners of Crete. Let's explore the city together!",
  hourlyRate: 45,
  languages: ["English", "Spanish", "French"],
  cover: "https://images.unsplash.com/photo-1575237402880-4b496a83ae04?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  profilePhoto: "https://plus.unsplash.com/premium_photo-1709311427600-e35ad9cc6244?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
}
]

    export function GuideCardList(){



    return (
        <section className="guide-card-list">
            <h2 className="guide-card-list__title">Guides</h2>
        <ul className="guide-card-list__items">
          {guides.map((guide)=> <GuideCard key={guide.id} guide={guide}/>)} 



        </ul>
        </section>
    )
}