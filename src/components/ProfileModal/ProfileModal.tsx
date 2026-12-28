import { ModalWithForm } from "../ModalWithForm/ModalWithForm"

export function ProfileModal() {
    return <ModalWithForm title="Edit Profile">
         <label className="modal__label"
              >Name
              <input
                className="modal__input"
                type="text"
                name="profile-name"
                id="profile-name-input"
                placeholder="Type your name"
        
                required
              />
             
            </label>
            <label className="modal__label">
              Description<input
                className="modal__input"
                type="text"
                name="profile-description"
                id="profile-description-input"
                placeholder="Describe yourself"
                required
              />
           
            </label>
    </ModalWithForm>
}