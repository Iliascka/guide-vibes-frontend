import { ModalWithForm } from "../ModalWithForm/ModalWithForm"
type ProfileModalProps = {
  isOpen:boolean;
 
}
export function ProfileModal({isOpen,}:ProfileModalProps) {
    return <ModalWithForm isOpen={isOpen} title="Edit Profile">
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