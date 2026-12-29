import { ModalWithForm } from "../ModalWithForm/ModalWithForm"

export function LoginModal() {
    return <ModalWithForm title="Sign in" secondaryBtn="Sign up">
    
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