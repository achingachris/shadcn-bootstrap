import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarInput } from "@/components/ui/sidebar";

export function SidebarOptInForm() {
  return (
    <Card size="sm" className="shadow-none">
      <CardHeader>
        <CardTitle className="fs-sm">Subscribe to our newsletter</CardTitle>
        <CardDescription>Opt-in to receive updates and news about the sidebar.</CardDescription>
      </CardHeader>
      <CardContent className="pt-3">
        <form>
          <div className="d-grid" style={{ gap: "0.625rem" }}>
            <SidebarInput type="email" placeholder="Email" aria-label="Email" />
            {/* The sidebar's primary colors through the button's theme tokens, so hover still darkens them. */}
            <Button
              className="w-100 shadow-none"
              size="sm"
              style={
                {
                  "--bs-theme-bg": "var(--sidebar-primary)",
                  "--bs-theme-contrast": "var(--sidebar-primary-foreground)",
                } as React.CSSProperties
              }
            >
              Subscribe
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
