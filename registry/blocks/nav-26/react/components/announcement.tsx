"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarLink, NavbarNav } from "@/components/ui/navbar";

export function Announcement() {
  const [open, setOpen] = React.useState(true);

  return (
    <div className="d-flex min-vh-100 flex-column">
      {open && (
        <div className="d-flex align-items-center justify-content-center gap-3 border-bottom px-4 py-2 fs-sm" role="region" aria-label="Announcement">
          <p className="mb-0 text-center">
            Workspace roles are in beta. <a href="#">Read the notes</a>
          </p>
          <Button variant="ghost" size="icon-sm" className="flex-shrink-0" aria-label="Dismiss announcement" onClick={() => setOpen(false)}>
            <X />
          </Button>
        </div>
      )}
      <Navbar expand="always" aria-label="Main">
        <NavbarBrand href="#">Acme</NavbarBrand>
        <NavbarContent heading="Acme">
          <NavbarNav>
            <NavbarItem>
              <NavbarLink href="#" active>
                Product
              </NavbarLink>
            </NavbarItem>
            <NavbarItem>
              <NavbarLink href="#">Pricing</NavbarLink>
            </NavbarItem>
          </NavbarNav>
        </NavbarContent>
      </Navbar>
      <main className="p-7">
        <h1 className="visually-hidden">Home</h1>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The bar sits above the navbar and leaves when it is dismissed. It is a region, so it has a name.
        </p>
      </main>
    </div>
  );
}
