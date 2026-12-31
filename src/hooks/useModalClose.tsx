import { useEffect } from "react";


export const useModalClose = (isOpen:boolean,onClose:()=>void) => {
const handleOverlayClick = (evt:React.MouseEvent<HTMLDivElement>) => {
    if(evt.target === evt.currentTarget){
        onClose();
    }
};

useEffect(()=>{
    if(!isOpen) return;
   
    const handleEscapeClose = (evt:KeyboardEvent) => {
        if(evt.key === "Escape"){
            onClose();
        }
    }

document.addEventListener("keydown",handleEscapeClose);
return () => {
    document.removeEventListener("keydown",handleEscapeClose);
}

},[isOpen,onClose])

return {handleOverlayClick};

}