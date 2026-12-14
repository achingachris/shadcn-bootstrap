"use client";

import { useState } from "react";
import { Camera } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Page() {
  const [saved, setSaved] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "52rem" }}>
      <header className="border-bottom pb-4 mb-5">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Profile
        </h1>
        <p className="fg-3 mb-0">How you appear to teammates across the workspace.</p>
      </header>

      <form
        className="d-flex flex-column gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        <Row className="g-5 align-items-start">
          <Col span={12} md={4}>
            <div className="d-flex flex-column align-items-start gap-3">
              <Avatar style={{ width: "5.5rem", height: "5.5rem" }}>
                <AvatarImage src="/placeholder.svg" alt="" />
                <AvatarFallback className="fs-xl">AO</AvatarFallback>
              </Avatar>
              <div>
                <p className="fw-medium mb-1">Avatar</p>
                <p className="fg-3 small mb-3">PNG or JPG up to 2 MB. Square crops work best.</p>
                <Button type="button" variant="outline" size="sm">
                  <Camera size={14} aria-hidden="true" />
                  Change photo
                </Button>
              </div>
            </div>
          </Col>
          <Col span={12} md={8}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="profile-name">Display name</FieldLabel>
                <Input id="profile-name" defaultValue="Amara Osei" required autoComplete="name" />
              </Field>
              <Field>
                <FieldLabel htmlFor="profile-title">Title</FieldLabel>
                <Input id="profile-title" defaultValue="Head of Product" autoComplete="organization-title" />
              </Field>
              <Field>
                <FieldLabel htmlFor="profile-bio">Bio</FieldLabel>
                <Textarea
                  id="profile-bio"
                  rows={4}
                  defaultValue="Building calm tools for busy teams. Based in Mombasa."
                />
                <FieldDescription>Shown on your profile and in mention cards. Keep it under 160 characters.</FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="profile-website">Website</FieldLabel>
                <Input id="profile-website" type="url" defaultValue="https://amara.dev" placeholder="https://" />
              </Field>
              <Field>
                <FieldLabel htmlFor="profile-twitter">X / Twitter</FieldLabel>
                <Input id="profile-twitter" defaultValue="@amaraosei" className="font-monospace" />
              </Field>
            </FieldGroup>
          </Col>
        </Row>

        <div className="d-flex align-items-center gap-3 border-top pt-4">
          <Button type="submit">Save profile</Button>
          {saved ? (
            <span role="status" className="fg-3 small">
              Profile updated.
            </span>
          ) : null}
        </div>
      </form>
    </main>
  );
}
