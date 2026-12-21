import "./ParticipantSelector.css"
import { GuestPicker } from "@kinetixui/ui";
import { useState } from "react";
 
 

export function ParticipanSelector (){
    const [guests, setGuests] = useState <Record<string,number>>({ adults: 2, children: 0 });

    return (
<GuestPicker
  label="Guests"
  categories={[
    { id: "adults", label: "Adults", description: "13 and over", min: 1 },
    { id: "children", label: "Children", description: "2 to 12" },
  ]}
  value={guests}
  onValueChange={setGuests}
  maxTotal={6}
  totalHint="Up to 6 guests per room."
/>
    )
}