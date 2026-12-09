"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Footer,
  FooterBottom,
  FooterCopyright,
  FooterLink,
  FooterList,
} from "@/components/ui/footer";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function SiteFooter() {
  const [sent, setSent] = useState(false);

  return (
    <Footer>
      <div className="d-flex flex-column lg:flex-row align-items-start justify-content-between gap-4 p-4">
        <div style={{ maxWidth: "20rem" }}>
          <p className="fw-semibold mb-1">The Monday letter</p>
          <p className="fg-3 mb-0">Once a month. No product pitches.</p>
        </div>
        {sent ? (
          <p className="mb-0">You are on the list.</p>
        ) : (
          <form
            className="d-flex flex-column gap-3"
            style={{ minWidth: "min(100%, 22rem)" }}
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <Field>
              <FieldLabel htmlFor="footer-letter">Email</FieldLabel>
              <Input id="footer-letter" type="email" required autoComplete="email" placeholder="amina@acme.com" />
            </Field>
            <Button type="submit" className="align-self-start">
              Subscribe
            </Button>
          </form>
        )}
      </div>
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
