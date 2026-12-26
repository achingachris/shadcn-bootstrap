// A Slider in a form that resets. The same code runs on Bootstrap 6 and 5.3.
import { Slider } from "@/components/ui/slider";

export default function Example() {
  return (
    <form>
      <Slider name="volume" aria-label="Volume" defaultValue={20} />
      <button type="reset">Reset</button>
    </form>
  );
}
