import { ModalWithForm } from "../ModalWithForm/ModalWithForm"

export function LoginModal() {
    return <ModalWithForm title="Sign in" secondaryBtn="Sign up">
         <label className="modal__label"
              >Email
              <input
                className="modal__input"
                type="text"
                name="profile-name"
                id="profile-name-input"
                placeholder="Enter email"
        
                required
              />
             
            </label>
            <label className="modal__label">
              Password<input
                className="modal__input"
                type="text"
                name="profile-description"
                id="profile-description-input"
                placeholder="Enter password"
                required
              />
            </label>
    </ModalWithForm>
}