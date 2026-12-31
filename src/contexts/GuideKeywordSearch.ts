import {createContext} from "react";
// Context stores a function that returns nothing (void).
// The empty function is the default fallback required by createContext.
type GuideKeywordSearchProps = {
guideKeyword:string;
submittedGuideKeyword:string;
setGuideKeyword:React.Dispatch<React.SetStateAction<string>>
handleKeyword: (keyword:string) => void;
}
export const GuideKeywordSearch = createContext<GuideKeywordSearchProps>({guideKeyword:"",
    submittedGuideKeyword:"",
    setGuideKeyword:() => {},
    handleKeyword: () => {},
})