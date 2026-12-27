import { useState } from "react";
import { DayPicker,UI } from "@daypicker/react";
import "@daypicker/react/style.css";
import "./DateSelector.css"

type DateSelectorProps = {
  navLayout:"around";
  selected: Date | undefined;
  setSelected : React.Dispatch<React.SetStateAction<string | undefined>>
}




export function DateSelector({selected,setSelected,navLayout}:DateSelectorProps) {

  const maxDate = new Date();
maxDate.setMonth(maxDate.getMonth() + 2) ;

  return (
    

    <DayPicker
    
    classNames = {{[UI.Footer]:"date-picker__footer",
      [UI.DayButton]:"date-picker__text",
      selected: "date-picker__selected"
    }}
      mode="single"
      startMonth={new Date()}
      endMonth = {maxDate}
      fixedWeeks
      selected={selected}
      onSelect={setSelected}
      navLayout={navLayout}
      disabled={[{before: new Date()},{after:maxDate}]}
      footer={
        selected ? `Selected: ${selected.toLocaleDateString()}` : "Pick a day."
      }
    />
  );
}