import { ModalWithForm } from "../ModalWithForm/ModalWithForm"


type LoginModalProps = {
  isOpen:boolean;
  onClose:() => void


}
export function LoginModal({isOpen,onClose}:LoginModalProps) {
    return <ModalWithForm isOpen={isOpen} onClose={onClose}  title="Sign in" secondaryBtn="Sign up">
    
         <label className="modal__label"
              >Email
              <input
                className="modal__input"
                type="email"
                 name="email"
                   id="login-email"
                placeholder="Enter email"
      required
              />
             
            </label>
            <label className="modal__label">
              Password<input
                className="modal__input"
                 type="password"
                 name="password"
              id="login-password"
         
                placeholder="Enter password"
                required
              />
            </label>
    </ModalWithForm>
}