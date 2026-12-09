import {
  Footer,
  FooterBottom,
  FooterBrand,
  FooterCopyright,
  FooterLink,
  FooterList,
} from "@/components/ui/footer";

const links = ["Product", "Pricing", "Journal", "Contact"];

export function SiteFooter() {
  return (
    <Footer>
      <FooterBottom>
        <FooterBrand>
          <a href="#" className="fw-semibold fg-body text-decoration-none">
            Acme
          </a>
        </FooterBrand>
        <FooterList>
          {links.map((link) => (
            <li key={link}>
              <FooterLink href="#">{link}</FooterLink>
            </li>
          ))}
        </FooterList>
        <FooterCopyright>© 2026 Acme Inc.</FooterCopyright>
      </FooterBottom>
    </Footer>
  );
}
