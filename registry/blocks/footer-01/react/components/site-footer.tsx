import {
  Footer,
  FooterBottom,
  FooterBrand,
  FooterContent,
  FooterCopyright,
  FooterDescription,
  FooterGroup,
  FooterGroupLabel,
  FooterLink,
  FooterList,
  FooterNav,
} from "@/components/ui/footer";

function Mark() {
  return (
    <span
      className="d-flex align-items-center justify-content-center flex-shrink-0 rounded-6 fg-contrast-primary bg-primary"
      style={{ width: "2rem", height: "2rem" }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 2h10" />
        <path d="M5 6h14" />
        <rect width="18" height="12" x="3" y="10" rx="2" />
      </svg>
    </span>
  );
}

const groups = [
  { label: "Product", links: ["Overview", "Pricing", "Changelog", "Roadmap"] },
  { label: "Company", links: ["About", "Blog", "Careers", "Contact"] },
  { label: "Resources", links: ["Documentation", "Guides", "Support"] },
];

// Links are plain <a> so the block runs anywhere React does; in Next.js, swap them for next/link.
export function SiteFooter({ floating = false }: { floating?: boolean }) {
  return (
    <Footer className={floating ? "footer-floating" : undefined}>
      <FooterContent>
        <FooterBrand>
          <a href="#" className="d-inline-flex align-items-center gap-2 fw-semibold fg-body text-decoration-none">
            <Mark />
            Acme Inc
          </a>
          <FooterDescription>
            Beautifully designed components for the apps you build, open source and yours to change.
          </FooterDescription>
        </FooterBrand>
        <FooterNav>
          {groups.map((group) => (
            <FooterGroup key={group.label}>
              <FooterGroupLabel>{group.label}</FooterGroupLabel>
              <FooterList>
                {group.links.map((link) => (
                  <li key={link}>
                    <FooterLink href="#">{link}</FooterLink>
                  </li>
                ))}
              </FooterList>
            </FooterGroup>
          ))}
        </FooterNav>
      </FooterContent>
      <FooterBottom>
        <FooterCopyright>© 2026 Acme Inc. All rights reserved.</FooterCopyright>
        <FooterList>
          <li>
            <FooterLink href="#">Privacy</FooterLink>
          </li>
          <li>
            <FooterLink href="#">Terms</FooterLink>
          </li>
          <li>
            <FooterLink href="#">Cookies</FooterLink>
          </li>
        </FooterList>
      </FooterBottom>
    </Footer>
  );
}
