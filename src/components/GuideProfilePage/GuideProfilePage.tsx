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
 if(!id || !Number.isInteger(Number(id))) return <p>Guide doesn't exist</p>;
 const guide = guides.find((guide)=> guide.id === Number(id));
 if(!guide) return <p>Guide doesn't exist</p>;
    return(
    <main className="guide-profile">
        <section className="guide-profile__overview">
      <GuideCard guide={guide} variant="profile"/>
      <div className="guide-profile__content">
       <div className="guide-profile__content-top"><h2 className="guide-profile__title">{`Meet ${guide.name}, your Private Guide in ${guide.location}`}</h2>
        <p className="guide-profile__description">{guide.profileDescriptionA}</p>
        <p className="guide-profile__description">{guide.profileDescriptionB}</p>
        <p className="guide-profile__description">{guide.profileDescriptionC}</p></div> 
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