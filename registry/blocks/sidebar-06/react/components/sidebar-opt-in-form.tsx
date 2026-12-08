import * as React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarInput } from "@/components/ui/sidebar";

export function SidebarOptInForm() {
  return (
    <Card className="gap-3 py-5 shadow-none">
      <CardHeader className="px-5">
        <CardTitle className="fs-sm">Subscribe to our newsletter</CardTitle>
        <CardDescription>Opt-in to receive updates and news about the sidebar.</CardDescription>
      </CardHeader>
      <CardContent className="px-5">
        <form>
          <div className="d-grid" style={{ gap: "0.625rem" }}>
            <SidebarInput type="email" placeholder="Email" />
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
