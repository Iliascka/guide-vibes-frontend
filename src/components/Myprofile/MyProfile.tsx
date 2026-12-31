import pencilIcon from "../../assets/my-profile/pencil.svg"
import profilePic from "../../assets/my-profile/profile-pic.png"
import "./MyProfile.css"
import guideBookinga from "../../assets/my-profile/guideBookinga.svg"
import guideBookingb from "../../assets/my-profile/guideBookingb.svg"
import guideBookingc from "../../assets/my-profile/guideBookingc.svg"
import guideBookingd from "../../assets/my-profile/guideBookingd.svg"
import athensBookingImage from "../../assets/my-profile/athens-bookingb.png"
import rhodesBookingImage from "../../assets/top-destinations/rhodes.png"
import mykonosBookingImage from "../../assets/top-destinations/mykonos.png"
import creteBookingImage from "../../assets/my-profile/crete-booking.png"
import compassIcon from "../../assets/my-profile/compass-icon.svg"


const previoudBookingData = [
  {
    location: "Athens",
    date: "June 9, 2025",
    name: "Rick",
    guideImage: guideBookinga,
    tourImage: athensBookingImage,
    _id:1
  },
  {
    location: "Rhodes",
    date: "May 15, 2025",
    name: "Aisha",
    guideImage: guideBookingb,
    tourImage: rhodesBookingImage,
    _id:2
  },
  {
    location: "Mykonos",
    date: "April 14, 2025",
    name: "Lina",
    guideImage: guideBookingc,
    tourImage: mykonosBookingImage,
    _id:3
  },
  {
    location: "Crete",
    date: "April 2, 2025",
    name: "Karim",
    guideImage: guideBookingd,
    tourImage: creteBookingImage,
    _id:4
  
  },
]

type MyProfileProps = {
  handleProfile:() => void;
  handleBecomeGuide:() => void;
}
export function MyProfile ({handleProfile,handleBecomeGuide}:MyProfileProps) {
   return (
    
     <section className="profile ">
  
   
   <div className="profile__header-container">
       <div className="profile__header">
                <img
                  className="profile__photo"
                  src={profilePic}
                  alt="Profile-picture"
                />
              
              <div className="profile__content">
                <h2 className="profile__name">Alex Rivera</h2>
       
                <button onClick={handleProfile} className="profile__btn-edit" type="button">
                  <img className="profile__btn-edit-icon"
                src={pencilIcon} alt="pencil-icon"
                  />
                  Edit Profile
                </button>
                </div>
   </div>
   <button onClick={handleBecomeGuide}  type="button" className="profile__become-guide">
    <img src={compassIcon} alt="compass-icon" className="profile__become-guide-img" />
    <p className="profile__become-guide-text">Become a Guide</p>
   </button>
          </div>
       <div className="profile__booking-container">
        <h2 className="profile__booking-text">Previous Bookings</h2>
      <ul className="profile__booking-card-list">
        {previoudBookingData.map((item)=>
           <li key={item._id} className="profile__booking-card">
            <img src={item.tourImage} alt="tour-image" className="profile__booking-card-img" />
            <div className="profile__booking-card-content">
              <div className="profile__booking-card-content-info"><h3 className="profile__booking-card-title">{item.location} Tour</h3>
                <p className="profile__booking-card-date">{item.date}</p></div>  
                <div className="profile__booking-card-footer">
                    <p className="profile__booking-card-footer-text">Provided by {item.name}</p>
                   <img src={item.guideImage} alt="guide-" className="profile__booking-card-footer-img" />
                </div>
            </div>
        </li>
        )}
     
        </ul>
       </div>
        </section>
        )  
}