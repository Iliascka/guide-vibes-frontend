import "./ModalWithForm.css"
import modalCloseLight from "../../assets/modal-close-dark.png"
import { useContext } from "react"
import { ModalContext } from "../../contexts/ModalContext"
import { useModalClose } from "../../hooks/useModalClose"

type ModalWithFormProps = {
    children:React.ReactNode;
    secondaryBtn?: string;
    title:string;
    isOpen:boolean;
    onSecondaryButtonClick?:() => void;
    submitBtn?:string;
    className?:string;
}


export function ModalWithForm({children,title,submitBtn,secondaryBtn,isOpen,onSecondaryButtonClick,className}:ModalWithFormProps){
  
const onClose = useContext(ModalContext);
const {handleOverlayClick} = useModalClose(isOpen,onClose);


    return(
    <div onClick={handleOverlayClick} className={`modal ${isOpen ?  "modal_is-opened" : ""}`}>
        <div className="modal__content modal__content_type_become-guide">
            <h2 className="modal__title">{title}</h2>
            <button onClick={onClose}  className="modal__close-btn">
              <img src={modalCloseLight} alt="Close" className="modal__close-icon" />
            </button>
            <form className="modal__form">
              {children}
              <div className="modal__buttons">
             <button className={`modal__submit-btn ${className} || ""`} type="submit">{submitBtn ||"Save"}</button>
              {  secondaryBtn && <button onClick={onSecondaryButtonClick}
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