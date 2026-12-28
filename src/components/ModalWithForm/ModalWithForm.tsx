import "./ModalWithForm.css"

export function ModalWithForm(){
    return(
    <div className="modal">
        <div className="modal__content">
            <h2 className="modal__title">{"title"}</h2>
            <button  className="modal__close">
              <img src={"modalCloseIcon"} alt="Close" className="modal__close-icon" />
            </button>
            <form className="modal__form">
              {"children"}
              <div className="modal__buttons">
        
                <button type="submit" className="modal__submit" >
        
                </button>
                <button
        
                  type="button"
                  className="modal__secondary-button"
                >
                  <span className="modal__secondary-text">or</span>{" "}
                  {"secondaryButtonText"}
                </button>
              </div>
            </form>
          </div>
    </div>
  )
}