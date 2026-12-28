import pencilIcon from "../../assets/my-profile/pencil.svg"
import profilePic from "../../assets/my-profile/profile-pic.png"
import "./MyProfile.css"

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
            <div className="profile__booking-card-img"></div>
            <div className="profile__booking-card-content">
                <h3 className="profile__booking-card-title">Athens Tour</h3>
                <p className="profile__booking-card-date">July 24, 2025</p>
                <div className="profile__booking-card-footer">
                    <p className="profile__booking-card-footer-text">Provided by Rick </p>
                    <p className="profile__booking-card-footerimg"></p>
                </div>
            </div>
        </li>
        </ul>
       </div>
        </section>
        )  
}