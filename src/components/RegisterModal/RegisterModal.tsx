import { ModalWithForm } from "../ModalWithForm/ModalWithForm"


type RegisterModalProps = {
    isOpen:boolean;
    onSecondaryButtonClick: () => void;
}

export function RegisterModal({isOpen,onSecondaryButtonClick}:RegisterModalProps) {
    return <ModalWithForm isOpen={isOpen} onSecondaryButtonClick={onSecondaryButtonClick} title="Sign up" secondaryBtn="Sign in">
         <label className="modal__label"
              >Name
              <input
                className="modal__input"
                    type="text"
                 name="name"
                id="register-username"
                placeholder="Enter your username"
        
                required
              />
             
            </label>
         <label className="modal__label"
              >Email
              <input
                className="modal__input"
                    type="email"
                 name="email"
                id="register-email"
                placeholder="Enter email"
        
                required
              />
             
            </label>
            <label className="modal__label">
              Password<input
                className="modal__input"
                   type="password"
                 name="password"
                  id="register-password"
                placeholder="Enter password"
                required
              />
            </label>
    </ModalWithForm>
}