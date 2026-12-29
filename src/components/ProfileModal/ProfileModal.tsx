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
              Profile Picture<div className="modal__upload-area">
                <input
                  className="modal__input modal__input_type_file"
                  type="file"
                  name="profile-picture"
                  id="profile-picture-input"
                  placeholder="Describe yourself"
                  accept="image/*"
                  required
                />
                <div className="modal__upload-text">
                  Choose an image
            
                </div>
                <span className="modal__upload-button">Browse</span>
              </div>
           
            </label>
    </ModalWithForm>
}