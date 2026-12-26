// Date pickers that leave the page while their calendar, which Bootstrap puts at the end of <body>, is there.
import * as React from "react";
import { DatePicker, DatePickerTrigger } from "@/components/ui/date-picker";

export default function Example() {
  const [shown, setShown] = React.useState(true);
  const own = React.useRef<HTMLButtonElement>(null);
  return (
    <>
      <button type="button" data-remove="" onClick={() => setShown(false)}>
        Remove
      </button>
      <button type="button" data-own-ref="" onClick={() => own.current?.focus()}>
        Focus
      </button>
      {shown && (
        <>
          <DatePicker data-case="field" aria-label="Date" />
          <DatePickerTrigger asChild>
            <button type="button" data-case="button" ref={own}>
              Pick a date
            </button>
          </DatePickerTrigger>
        </>
      )}
    </>
  );
}
