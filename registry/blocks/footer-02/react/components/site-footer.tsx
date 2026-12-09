import {
  Footer,
  FooterBottom,
  FooterCopyright,
  FooterLink,
  FooterList,
} from "@/components/ui/footer";

// Links are plain <a> so the block runs anywhere React does; in Next.js, swap them for next/link.
export function SiteFooter() {
  return (
    <Footer className="footer-floating">
      <FooterBottom>
        <FooterCopyright>© 2026 Acme Inc.</FooterCopyright>
        <FooterList>
          <li>
            <FooterLink href="#">Docs</FooterLink>
          </li>
          <li>
            <FooterLink href="#">Blog</FooterLink>
          </li>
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
