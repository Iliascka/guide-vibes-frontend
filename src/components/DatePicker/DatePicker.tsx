import { useState } from "react";
import { DayPicker,UI } from "@daypicker/react";
import "@daypicker/react/style.css";
import "./DatePicker.css"

type DatePickerProps = {
  navLayout:"around"
}




export function DatePicker({navLayout}:DatePickerProps) {
  const [selected, setSelected] = useState<Date>();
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