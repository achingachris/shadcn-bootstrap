// Where a Select's value comes from: a form that resets, a parent that keeps it, options that load later.
import * as React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const FRUITS = ["Apple", "Banana", "Cherry"];

function Fruit({ name, fruits = FRUITS, ...props }: React.ComponentProps<typeof Select> & { name: string; fruits?: string[] }) {
  return (
    <Select name={name} {...props}>
      <SelectTrigger data-case={name} aria-label={name}>
        <SelectValue placeholder="Pick" />
      </SelectTrigger>
      <SelectContent>
        {fruits.map((fruit) => (
          <SelectItem key={fruit} value={fruit.toLowerCase()}>
            {fruit}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default function Example() {
  const [loaded, setLoaded] = React.useState<string[]>([]);
  return (
    <>
      <form>
        <Fruit name="preset" defaultValue="apple" />
        <Fruit name="empty" />
        <button type="reset">Reset</button>
      </form>
      <Fruit name="fixed" value="apple" />
      <Fruit name="late" defaultValue="banana" fruits={loaded} />
      <button type="button" data-load="" onClick={() => setLoaded(FRUITS)}>
        Load
      </button>
    </>
  );
}
