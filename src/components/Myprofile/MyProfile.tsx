import pencilIcon from "../../assets/my-profile/pencil.svg"
import profilePic from "../../assets/my-profile/profile-pic.png"
import athensPic from "../../assets/my-profile/athens-booking.png"
import "./MyProfile.css"
import guideImga from "../../assets/review-users/user3.svg"

export function MyProfile () {
   return (
     <section className="profile ">
   <div className="profile__header-container">
       <div className="profile__content">
                <img
                  className="profile__avatar"
                  src={profilePic}
                  alt="Profile-picture"
                />
              </div>
              <div className="profile__content">
                <h2 className="profile__name">Alex Rivera</h2>
       
                <button className="profile__btn-edit" type="button">
                  <img className="profile__btn-edit-icon"
                src={pencilIcon} alt="pencil-icon"
                  />
                  Edit Profile
                </button>
   </div>
          </div>
       <div className="profile__booking-container">
        <h2 className="profile__booking-text">Previous Bookings</h2>
      <ul className="profile_-booking-card-list">
        <li className="profile__booking-card">
            <img src={athensPic} alt="" className="profile__booking-card-img" />
            <div className="profile__booking-card-content">
              <div className="profile__booking-card-content-info"><h3 className="profile__booking-card-title">Athens Tour</h3>
                <p className="profile__booking-card-date">July 24, 2025</p></div>  
                <div className="profile__booking-card-footer">
                    <p className="profile__booking-card-footer-text">Provided by Rick  </p>
                   <img src={guideImga} alt="guide-" className="profile__booking-card-footer-img" />
                </div>
            </div>
        </li>
        </ul>
       </div>
        </section>
        )  
}