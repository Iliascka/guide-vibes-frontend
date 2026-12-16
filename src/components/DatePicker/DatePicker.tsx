import { useState } from "react";

import { DayPicker } from "@daypicker/react";
import "@daypicker/react/style.css";

export function DatePicker() {
  const [selected, setSelected] = useState<Date>();
  const maxDate = new Date();
maxDate.setMonth(maxDate.getMonth() + 2) ;

  return (

    <DayPicker
      mode="single"
      endMonth = {maxDate}
      selected={selected}
      onSelect={setSelected}
      disabled={[{before: new Date()},{after:maxDate}]}
      footer={
        selected ? `Selected: ${selected.toLocaleDateString()}` : "Pick a day."
      }
    />
  );
}