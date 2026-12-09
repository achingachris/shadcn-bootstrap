import { BarChart3, Blocks, BookOpen, Building, Lock, Rocket, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Navbar,
  NavbarActions,
  NavbarBrand,
  NavbarContent,
  NavbarToggle,
} from "@/components/ui/navbar";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

function Mark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 2h10" />
      <path d="M5 6h14" />
      <rect width="18" height="12" x="3" y="10" rx="2" />
    </svg>
  );
}

const panel = { width: "min(40rem, calc(100vw - 2rem))" };

function Item({ href, icon: Icon, title, children }: { href: string; icon: typeof Rocket; title: string; children: string }) {
  return (
    <NavigationMenuLink href={href} className="flex-row align-items-start gap-3">
      <Icon />
      <span>
        <span className="d-block fw-medium lh-1">{title}</span>
        <span className="d-block mt-1 fg-3">{children}</span>
      </span>
    </NavigationMenuLink>
  );
}

// Links are plain <a> so the block runs anywhere React does; in Next.js, swap them for next/link.
export function SiteHeader() {
  return (
    <Navbar expand="lg" aria-label="Main">
      <NavbarToggle />
      <NavbarBrand href="#">
        <Mark />
        Acme
      </NavbarBrand>
      <NavbarContent heading="Acme">
        <NavigationMenu aria-label="Primary">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Product</NavigationMenuTrigger>
              <NavigationMenuContent className="md:grid-cols-2" style={panel}>
                <NavigationMenuLink href="#" className="align-items-start" style={{ gridRow: "span 3", background: "var(--muted)" }}>
                  <span className="fw-medium mb-2">Acme Platform</span>
                  <span className="fg-3 lh-sm">Projects, docs, and billing in one workspace.</span>
                </NavigationMenuLink>
                <Item href="#" icon={Rocket} title="Launch">Ship a project without a setup guide.</Item>
                <Item href="#" icon={BarChart3} title="Analytics">See who uses what, without a second tool.</Item>
                <Item href="#" icon={Workflow} title="Automations">Hand the next step to a teammate.</Item>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
              <NavigationMenuContent className="md:grid-cols-2" style={panel}>
                <Item href="#" icon={Building} title="Enterprise">Roles, SSO, and an audit log.</Item>
                <Item href="#" icon={Blocks} title="Agencies">One login, a workspace per client.</Item>
                <Item href="#" icon={Lock} title="Security">Encryption, sessions, and export.</Item>
                <Item href="#" icon={BookOpen} title="Docs">Guides written for the person shipping it.</Item>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" className="navigation-menu-trigger">
                Pricing
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#" className="navigation-menu-trigger" active>
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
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
