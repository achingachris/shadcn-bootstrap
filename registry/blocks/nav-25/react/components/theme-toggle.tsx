"use client";

import * as React from "react";
import { Monitor, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const modes = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
] as const;

type Mode = (typeof modes)[number]["id"];

export function ThemeToggle() {
  const [mode, setMode] = React.useState<Mode>("system");

  React.useEffect(() => {
    const current = document.documentElement.getAttribute("data-bs-theme");
    if (current === "light" || current === "dark") setMode(current);
  }, []);

  function choose(next: string) {
    const value = next as Mode;
    setMode(value);
    const root = document.documentElement;
    if (value === "system") root.removeAttribute("data-bs-theme");
    else root.setAttribute("data-bs-theme", value);
  }

  const current = modes.find((item) => item.id === mode) ?? modes[2];
  const Icon = current.icon;

  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className="d-flex align-items-center gap-3 border-bottom px-4" style={{ height: "3.5rem" }}>
        <span className="fw-medium">Acme</span>
        <DropdownMenu className="ms-auto">
          <DropdownMenuTrigger asChild data-bs-placement="bottom-end" data-bs-offset="0,8">
            <Button variant="outline" size="sm" className="gap-2" aria-label={`Theme: ${current.label}`}>
              <Icon />
              {current.label}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent style={{ width: "12rem" }}>
            <DropdownMenuRadioGroup value={mode} onValueChange={choose}>
              {modes.map((item) => (
                <DropdownMenuRadioItem key={item.id} value={item.id}>
                  <item.icon />
                  {item.label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <main className="d-flex flex-column gap-3 p-7">
        <h1 className="h3 mb-0">Theme</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          Light and dark set the page. System follows the device. The sample card uses the same tokens as the rest of the UI.
        </p>
        <div className="rounded-6 border p-4" style={{ maxWidth: "24rem" }}>
          <h2 className="h6">Sample card</h2>
          <p className="fg-3 mb-0">Borders, text, and the surface all follow the choice.</p>
        </div>
      </main>
    </div>
  );
}
