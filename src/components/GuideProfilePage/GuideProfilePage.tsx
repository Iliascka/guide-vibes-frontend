import { GuideCard } from "../GuideCard/GuideCard";
import {useParams} from "react-router-dom"
import "./GuideProfilePage.css"
import artIcon from "../../assets/activity-icons/art-icon.svg";
import cultureIcon from "../../assets/activity-icons/culture-icon.svg";
import explorationIcon from "../../assets/activity-icons/exploration-icon.svg";
import foodIcon from "../../assets/activity-icons/food-icon.svg";
import nightlifeIcon from "../../assets/activity-icons/nightlife-icon.svg";
import pickUpIcon from "../../assets/activity-icons/pick-up-icon.svg";
import shoppingIcon from "../../assets/activity-icons/shopping-icon.svg";
import sportsIcon from "../../assets/activity-icons/sports-icon.svg";
import tanslationIcon from "../../assets/activity-icons/tanslation-icon.svg";
import theatreIcon from "../../assets/activity-icons/theatre'-icon.svg";
import { TourGallery } from "./TourGallery/TourGallery";
import { ReviewCardList } from "./ReviewCardsList/ReviewCardList";
import {guides} from "../GuideCardList/GuideCardList"

const guideProfile = {name:"Nancy",
    id:1,location:"Athens",
  description:"I keep things simple: good company,  cool places,  and some fun along the way.",
  hourlyRate:40,
  languages:["English","Spanish"],
  cover:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGZNqMB2cz3EPbvGGQRVQ9ihHBHvU7MzukKW4BbnLxrvt160SJ3LgtrfyX&s=10",
  profilePhoto:"https://images.unsplash.com/photo-1739133783169-364d7fc3d77a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  profileDescriptionA:"Nancy loves sharing the best of Athens, from its iconic landmarks to the little places that make the city special.",
  profileDescriptionB:"Whether exploring the Acropolis, discovering local spots or enjoying the atmosphere of the city, she wants every experience to feel enjoyable and authentic. ",
  profileDescriptionC:"Fluent in English and Spanish, Nancy keeps things simple: good company, cool places, and some fun along the way.",
  profileTitle:"Meet Nancy, your Private Guide in Athens"
};

const profileContent = [
  { text: "Translation & Interpretation", icon: tanslationIcon },
  { text: "Pick-up & Driving Tours", icon: pickUpIcon },
  { text: "Shopping", icon: shoppingIcon },
  { text: "Nightlife & Bars", icon: nightlifeIcon },
  { text: "Food & Restaurant", icon: foodIcon },
  { text: "Art & Museums", icon: artIcon },
  { text: "Sports & Recreation", icon: sportsIcon },
  { text: "History & Culture", icon: cultureIcon },
  { text: "Exploration & Sightseeing", icon: explorationIcon },
  { text: "Theatre & Live Performances", icon: theatreIcon },
];


export function GuideProfilePage(){
  const {id} = useParams();
 if(!id || !Number.isInteger(id)) return <p>Guide doesn't exist</p>;
 const guide = guides.find((guide)=> guide.id === Number(id));
 if(!guide) return <p>Guide doesn't exist</p>;


    return(
    <main className="guide-profile">
        <section className="guide-profile__overview">
          <p>{id}</p>
      <GuideCard guide={guide} variant="profile"/>
      <div className="guide-profile__content">
       <div className="guide-profile__content-top"><h2 className="guide-profile__title">{guideProfile.profileTitle}</h2>
        <p className="guide-profile__description">{guideProfile.profileDescriptionA}</p>
        <p className="guide-profile__description">{guideProfile.profileDescriptionB}</p>
        <p className="guide-profile__description">{guideProfile.profileDescriptionC}</p></div> 
         <h3 className="guide-profile__activities-title">Activities</h3>
        <div className="guide-profile__activities">
         
            <ul className="guide-profile__activity-items">
           { profileContent.slice(0, 5).map((item)=><li className="guide-profile__activity-item">
            <img src={item.icon} alt="activity-icon" className="guide-profile__activity-icon" />
            <p className="guide-profile__activity-name">{item.text}</p>
                
            </li>)}
            </ul>
            <ul className="guide-profile__activity-items">
           { profileContent.slice(5, 10).map((item)=><li className="guide-profile__activity-item">
            <img src={item.icon} alt="activity-icon" className="guide-profile__activity-icon" />
            <p className="guide-profile__activity-name">{item.text}</p>
                
            </li>)}
            </ul>
        </div>
      </div>
      </section>

      <TourGallery/>
      <ReviewCardList/>
      </main>
    );
}