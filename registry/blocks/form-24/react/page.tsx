"use client";

import { useState } from "react";
import { Plus, UserRound } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const people = {
  Engineering: [
    { id: "ada", name: "Ada Okello", initials: "AO" },
    { id: "ben", name: "Ben Mwangi", initials: "BM" },
  ],
  Design: [
    { id: "cira", name: "Cira Wanjiru", initials: "CW" },
    { id: "dev", name: "Dev Patel", initials: "DP" },
  ],
};

export default function Page() {
  const [value, setValue] = useState("cira");
  const [created, setCreated] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [guestName, setGuestName] = useState("");

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "28rem" }}>
      <header>
        <h1 className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
          Assign owner
        </h1>
        <p className="fg-3 mb-0">Search people by team, or create a guest.</p>
      </header>

      <Field>
        <FieldLabel id="owner-label">Owner</FieldLabel>
        <Combobox value={value} onValueChange={setValue}>
          <ComboboxTrigger aria-labelledby="owner-label" className="w-100 justify-content-between">
            <ComboboxValue placeholder="Select a person" />
          </ComboboxTrigger>
          <ComboboxContent>
            <ComboboxInput placeholder="Search people" />
            <ComboboxEmpty>No people found.</ComboboxEmpty>
            <ComboboxList aria-label="People">
              {Object.entries(people).map(([group, members]) => (
                <ComboboxGroup key={group}>
                  <ComboboxLabel>{group}</ComboboxLabel>
                  {members.map((person) => (
                    <ComboboxItem key={person.id} value={person.id}>
                      <span className="d-inline-flex align-items-center gap-2">
                        <Avatar style={{ width: "1.5rem", height: "1.5rem" }}>
                          <AvatarImage src="/placeholder.svg" alt="" />
                          <AvatarFallback className="small">{person.initials}</AvatarFallback>
                        </Avatar>
                        {person.name}
                      </span>
                    </ComboboxItem>
                  ))}
                </ComboboxGroup>
              ))}
              {created ? (
                <ComboboxGroup>
                  <ComboboxLabel>Guests</ComboboxLabel>
                  <ComboboxItem value="guest">
                    <span className="d-inline-flex align-items-center gap-2">
                      <UserRound size={14} aria-hidden="true" />
                      {created}
                    </span>
                  </ComboboxItem>
                </ComboboxGroup>
              ) : null}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>

      {creating ? (
        <form
          className="d-flex flex-wrap gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!guestName.trim()) return;
            setCreated(guestName.trim());
            setValue("guest");
            setCreating(false);
            setGuestName("");
          }}
        >
          <Input
            aria-label="Guest name"
            placeholder="Guest name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            autoFocus
          />
          <Button type="submit">Add</Button>
          <Button type="button" variant="outline" onClick={() => setCreating(false)}>
            Cancel
          </Button>
        </form>
      ) : (
        <Button type="button" variant="outline" className="align-self-start" onClick={() => setCreating(true)}>
          <Plus size={14} aria-hidden="true" />
          Create guest
        </Button>
      )}

      <p className="small fg-3 mb-0" role="status">
        Selected value: <span className="fw-medium">{value}</span>
      </p>
    </main>
  );
}
