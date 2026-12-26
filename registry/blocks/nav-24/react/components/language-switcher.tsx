"use client";

import * as React from "react";
import { Globe } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languages = [
  { id: "en", name: "English", code: "EN" },
  { id: "fr", name: "Français", code: "FR" },
  { id: "es", name: "Español", code: "ES" },
  { id: "de", name: "Deutsch", code: "DE" },
  { id: "sw", name: "Kiswahili", code: "SW" },
];

export function LanguageSwitcher() {
  const [current, setCurrent] = React.useState("en");
  const language = languages.find((item) => item.id === current) ?? languages[0];

  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className="d-flex align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
        <span className="fw-medium">Acme</span>
        <DropdownMenu className="ms-auto">
          <DropdownMenuTrigger asChild data-bs-placement="bottom-end" data-bs-offset="0,8">
            <Button variant="outline" size="sm" className="gap-2" aria-label={`Language: ${language.code} (${language.name})`}>
              <Globe />
              {language.code}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent style={{ width: "14rem" }}>
            <DropdownMenuRadioGroup value={current} onValueChange={setCurrent}>
              {languages.map((item) => (
                <DropdownMenuRadioItem key={item.id} value={item.id}>
                  <span className="d-flex flex-grow-1 align-items-center gap-2">
                    {item.name}
                    <span className="ms-auto fg-3 fs-xs">{item.code}</span>
                  </span>
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <main className="p-7">
        <h1 className="h3 mb-2">{language.name}</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The button shows the code. The menu uses each language's own name, and the check follows the choice.
        </p>
      </main>
    </div>
  );
}
