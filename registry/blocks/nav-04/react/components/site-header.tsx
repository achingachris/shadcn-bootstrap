import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  return (
    <Navbar expand="md" aria-label="Main">
        <NavbarToggle />
        <NavbarBrand href="#">
          <Mark />
          Acme
        </NavbarBrand>
        <NavbarContent heading="Acme">
          <NavbarNav>
            <NavbarItem>
              <NavbarLink href="#" active>
                Docs
              </NavbarLink>
            </NavbarItem>
            <NavbarItem>
              <NavbarLink href="#">Components</NavbarLink>
            </NavbarItem>
            <NavbarItem>
              <NavbarLink href="#">Blocks</NavbarLink>
            </NavbarItem>
          </NavbarNav>
          <form className={styles.search} role="search" action="#">
            <Search aria-hidden="true" />
            <Input type="search" placeholder="Search docs" aria-label="Search docs" />
          </form>
        </NavbarContent>
        <NavbarActions>
          <Button size="sm" asChild>
            <a href="#">Sign up</a>
          </Button>
        </NavbarActions>
    </Navbar>
  );
}
