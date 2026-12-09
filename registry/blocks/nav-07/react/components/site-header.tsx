"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarLink,
  NavbarNav,
  NavbarToggle,
} from "@/components/ui/navbar";
import { cn } from "@/lib/utils";
import styles from "./site-header.module.css";

function Mark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 2h10" />
      <path d="M5 6h14" />
      <rect width="18" height="12" x="3" y="10" rx="2" />
    </svg>
  );
}

// Links are plain <a> so the block runs anywhere React does; in Next.js, swap them for next/link.
export function SiteHeader() {
  const [solid, setSolid] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Navbar expand="md" aria-label="Main" className={cn(styles.bar, solid && styles.solid)}>
      <NavbarToggle />
      <NavbarBrand href="#">
        <Mark />
        Acme
      </NavbarBrand>
      <NavbarContent heading="Acme">
        <NavbarNav>
          <NavbarItem>
            <NavbarLink href="#" active>
              Product
            </NavbarLink>
          </NavbarItem>
          <NavbarItem>
            <NavbarLink href="#">Stories</NavbarLink>
          </NavbarItem>
          <NavbarItem>
            <NavbarLink href="#">Pricing</NavbarLink>
          </NavbarItem>
        </NavbarNav>
      </NavbarContent>
      <NavbarActions>
        <Button variant="ghost" size="sm" className={styles.ghost} asChild>
          <a href="#">Log in</a>
        </Button>
        <Button size="sm" asChild>
          <a href="#">Start free</a>
        </Button>
      </NavbarActions>
    </Navbar>
  );
}
