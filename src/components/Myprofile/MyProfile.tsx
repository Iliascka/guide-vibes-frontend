import pencilIcon from "../../assets/pencil.svg"
import profilePic from "../../assets/profile-pic.png"
import "./MyProfile.css"

export function MyProfile () {
   return (
     <section className="profile ">
          <div className="profile__avatar-container">
            <img
              className="profile__avatar"
              src={profilePic}
              alt="Profile-picture"
            />
          </div>
          <div className="profile__content">
            <h1 className="profile__name">Alex Rivera</h1>
           
            <button className="profile__btn-edit" type="button">
              <img className="profile__btn-edit-icon"
            src={pencilIcon} alt="pencil-icon"
              />
              Edit Profile
            </button>
          </div>
       
        </section>
        )  
}