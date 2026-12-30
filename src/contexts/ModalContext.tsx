import {createContext} from "react";
// Context stores a function that returns nothing (void).
// The empty function is the default fallback required by createContext.
export const ModalContext = createContext<() => void>(()=>{})