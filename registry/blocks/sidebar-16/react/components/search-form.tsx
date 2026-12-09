import { Search } from "lucide-react";

import { Label } from "@/components/ui/label";
import { SidebarInput } from "@/components/ui/sidebar";

export function SearchForm({ ...props }: React.ComponentProps<"form">) {
  return (
    <form {...props}>
      <div className="position-relative">
        <Label htmlFor="search" className="visually-hidden">
          Search
        </Label>
        <SidebarInput id="search" placeholder="Type to search..." className="ps-8" style={{ height: "2rem" }} />
        <Search
          size={16}
          className="pe-none position-absolute top-50 translate-middle-y opacity-50 user-select-none"
          style={{ insetInlineStart: "0.5rem" }}
        />
      </div>
    </form>
  );
}
