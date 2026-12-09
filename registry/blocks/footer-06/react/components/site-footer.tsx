import { Footer, FooterBottom, FooterCopyright, FooterLink, FooterList } from "@/components/ui/footer";

export function SiteFooter() {
  return (
    <Footer>
      <FooterBottom>
        <FooterCopyright>© 2026 Acme Inc.</FooterCopyright>
        <FooterList>
          <li>
            <FooterLink href="#">Privacy</FooterLink>
          </li>
          <li>
            <FooterLink href="#">Terms</FooterLink>
          </li>
        </FooterList>
      </FooterBottom>
    </Footer>
  );
}
