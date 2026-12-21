import "./ParticipantSelector.css"
import { useState } from "react";
 
 interface ParticipantSelectorProps {
    className?:string;
 }

export function ParticipantSelector ({className}:ParticipantSelectorProps){
    const [guests, setGuests] = useState <Record<string,number>>({ adults: 2, children: 0 });

    return (
<section className="participant-selector"></section>
    )
}