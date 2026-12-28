import "./ModalWithForm.css"
import modalCloseLight from "../../assets/modal-close-dark.png"

type ModalWithFormProps = {
    children:React.ReactNode;
    secondaryBtn?: string;
    title:string;
}

export function ModalWithForm({children,title,secondaryBtn}:ModalWithFormProps){
    return(
    <div className="modal">
        <div className="modal__content">
            <h2 className="modal__title">{title}</h2>
            <button  className="modal__close-btn">
              <img src={modalCloseLight} alt="Close" className="modal__close-icon" />
            </button>
            <form className="modal__form">
              {children}
              <div className="modal__buttons">
             <button className="modal__submit-btn" type="submit">Save</button>
              {  secondaryBtn && <button
                  type="button"
                  className="modal__secondary-button"
                >
                  <span className="modal__secondary-text">or</span>
                  {secondaryBtn}
                </button>}
             
                </div>
            </form>
          </div>
    </div>
  )
}