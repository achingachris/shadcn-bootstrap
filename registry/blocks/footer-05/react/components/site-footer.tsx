import {
  Footer,
  FooterBottom,
  FooterContent,
  FooterCopyright,
  FooterGroup,
  FooterGroupLabel,
  FooterLink,
  FooterList,
  FooterNav,
} from "@/components/ui/footer";

const groups = [
  { label: "Product", links: ["Overview", "Pricing", "Changelog", "Roadmap", "Security", "Status"] },
  { label: "Company", links: ["About", "Journal", "Careers", "Press", "Contact"] },
  { label: "Resources", links: ["Docs", "Guides", "Customers", "Support"] },
  { label: "Legal", links: ["Privacy", "Terms", "DPA", "Cookies"] },
];

export function SiteFooter() {
  return (
    <Footer>
      <FooterContent>
        <FooterNav aria-label="Sitemap">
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
        <FooterCopyright>© 2026 Acme Inc.</FooterCopyright>
      </FooterBottom>
    </Footer>
  );
}
