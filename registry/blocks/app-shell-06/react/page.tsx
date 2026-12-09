"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Page() {
  const [saved, setSaved] = useState(false);
  const [requireSso, setRequireSso] = useState(true);
  const [weeklyEmail, setWeeklyEmail] = useState(true);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "62rem" }}>
      <header className="border-bottom pb-4 mb-5">
        <p className="fg-3 small mb-1">Northwind</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Workspace settings
        </h1>
        <p className="fg-3 mb-0">Manage general details, authentication policies, and notifications.</p>
      </header>

      <Tabs
        defaultValue="general"
        orientation="vertical"
        className="flex-column md:flex-row align-items-stretch md:align-items-start gap-6"
      >
        <TabsList aria-label="Workspace settings" className="w-100 md:w-auto flex-shrink-0" style={{ minWidth: "13rem" }}>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <form
            className="d-flex flex-column gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSaved(true);
            }}
          >
            <div>
              <h2 className="h4 mb-1">General</h2>
              <p className="fg-3 small mb-0">Identity shown on invites and exported PDFs.</p>
            </div>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="set-name">Workspace name</FieldLabel>
                <Input id="set-name" defaultValue="Northwind" />
              </Field>
              <Field>
                <FieldLabel htmlFor="set-domain">Verified domain</FieldLabel>
                <Input id="set-domain" defaultValue="northwind.com" />
                <FieldDescription>Members with this domain can join without manual approval.</FieldDescription>
              </Field>
            </FieldGroup>
            <div className="d-flex align-items-center gap-3">
              <Button type="submit">Save changes</Button>
              {saved ? (
                <span role="status" className="fg-3 small">
                  Saved.
                </span>
              ) : null}
            </div>
          </form>
        </TabsContent>

        <TabsContent value="security">
          <div className="d-flex flex-column gap-4">
            <div>
              <h2 className="h4 mb-1">Security</h2>
              <p className="fg-3 small mb-0">Control how teammates sign in to Northwind.</p>
            </div>
            <div className="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
              <div>
                <p id="sso-toggle" className="mb-0 fw-medium">
                  Require SSO for company domain
                </p>
                <p className="fg-3 small mb-0">Redirect northwind.com accounts to Okta SAML 2.0.</p>
              </div>
              <Switch checked={requireSso} onCheckedChange={setRequireSso} aria-labelledby="sso-toggle" />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <div className="d-flex flex-column gap-4">
            <div>
              <h2 className="h4 mb-1">Notifications</h2>
              <p className="fg-3 small mb-0">Choose default delivery schedules for the workspace.</p>
            </div>
            <div className="d-flex align-items-center justify-content-between gap-3 border-top pt-4">
              <div>
                <p id="digest-toggle" className="mb-0 fw-medium">
                  Friday summary email
                </p>
                <p className="fg-3 small mb-0">Send a weekly recap of approved briefs every Friday at 16:00.</p>
              </div>
              <Switch checked={weeklyEmail} onCheckedChange={setWeeklyEmail} aria-labelledby="digest-toggle" />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="billing">
          <div className="d-flex flex-column gap-3">
            <h2 className="h4 mb-0">Billing</h2>
            <p className="fg-3 mb-0">Team plan · 14 active seats · Renews May 1, 2027.</p>
            <div>
              <Button type="button" variant="outline">
                Download latest invoice
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}
