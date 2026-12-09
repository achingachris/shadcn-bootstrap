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

function Mark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 2h10" />
      <path d="M5 6h14" />
      <rect width="18" height="12" x="3" y="10" rx="2" />
    </svg>
  );
}

// Links are plain <a> so the block runs anywhere React does; in Next.js, swap them for next/link.
export function SiteHeader({ floating = false }: { floating?: boolean }) {
  return (
    <Navbar expand="md" aria-label="Main" className={floating ? "navbar-floating" : undefined}>
      <NavbarToggle />
      <NavbarBrand href="#">
        <Mark />
        Acme Inc
      </NavbarBrand>
      <NavbarContent heading="Acme Inc">
        <NavbarNav>
          <NavbarItem>
            <NavbarLink href="#" active>
              Product
            </NavbarLink>
          </NavbarItem>
          <NavbarItem>
            <NavbarLink href="#">Pricing</NavbarLink>
          </NavbarItem>
          <NavbarItem>
            <NavbarLink href="#">Docs</NavbarLink>
          </NavbarItem>
          <NavbarItem>
            <NavbarLink href="#">Blog</NavbarLink>
          </NavbarItem>
        </NavbarNav>
      </NavbarContent>
      <NavbarActions>
        <Button variant="outline" size="sm" asChild>
          <a href="#">Log in</a>
        </Button>
        <Button size="sm" asChild>
          <a href="#">Sign up</a>
        </Button>
      </NavbarActions>
    </Navbar>
  );
}
