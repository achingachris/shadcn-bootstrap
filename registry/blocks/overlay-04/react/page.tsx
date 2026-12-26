"use client";

import { FilePenLine } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import styles from "./page.module.css";

const sections = [
  ["Summary", "What changed and why it matters to customers."],
  ["Audience", "Who should see this release note first."],
  ["Rollout", "Channels, dates, and owners for the announcement."],
  ["Risks", "Known gaps, workarounds, and support macros."],
];

const slug = (text: string) => text.toLowerCase().replace(/\W+/g, "-");

export default function Page() {
  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "44rem" }}>
        <p className="fg-3 small mb-2">Docs · Releases</p>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-5">
          <div>
            <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
              Release notes draft
            </h1>
            <p className="fg-3 mb-0">Open the editor for a full-screen pass with a sticky save bar.</p>
          </div>
          <Dialog id="overlay-04-fullscreen">
            <DialogTrigger asChild>
              <Button>
                <FilePenLine size={15} aria-hidden="true" />
                Open editor
              </Button>
            </DialogTrigger>
            <DialogContent className={`dialog-fullscreen ${styles.shell}`} showCloseButton={false}>
              <div className={`${styles.header} px-7 py-4`}>
                <DialogHeader className="mb-0 p-0 border-0">
                  <DialogTitle>Edit release notes</DialogTitle>
                  <DialogDescription>Header and footer stay put while the body scrolls.</DialogDescription>
                </DialogHeader>
              </div>
              <div className={styles.body}>
                <Row gutter={5}>
                  <Col span={12} lg={8}>
                    <FieldGroup>
                      <Field>
                        <FieldLabel htmlFor="release-title">Title</FieldLabel>
                        <Input id="release-title" defaultValue="March reliability refresh" />
                      </Field>
                      <Field>
                        <FieldLabel htmlFor="release-lede">Lede</FieldLabel>
                        <Textarea
                          id="release-lede"
                          rows={4}
                          defaultValue="Faster exports, clearer audit trails, and a quieter notification inbox."
                        />
                      </Field>
                      {sections.map(([label, hint]) => (
                        <Field key={label}>
                          <FieldLabel htmlFor={`section-${slug(label)}`}>{label}</FieldLabel>
                          <Textarea id={`section-${slug(label)}`} rows={5} placeholder={hint} />
                        </Field>
                      ))}
                    </FieldGroup>
                  </Col>
                  <Col span={12} lg={4}>
                    <div className="border rounded-3 p-4 sticky-top" style={{ top: "1rem" }}>
                      <p className="small fw-medium mb-2">Checklist</p>
                      <ul className="small fg-3 mb-0 ps-3">
                        <li className="mb-2">Link related changelog entries</li>
                        <li className="mb-2">Confirm support macros</li>
                        <li className="mb-0">Schedule customer email</li>
                      </ul>
                    </div>
                  </Col>
                </Row>
              </div>
              <div className={styles.footer}>
                <DialogClose asChild>
                  <Button type="button" variant="outline">
                    Discard
                  </Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button type="button">Save draft</Button>
                </DialogClose>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <article className="border-top pt-5">
          <h2 className="h5 mb-2">March reliability refresh</h2>
          <p className="fg-3 mb-0">
            Draft status. Open the full-screen editor to revise sections without losing the page context behind the
            dialog.
          </p>
        </article>
      </div>
    </main>
  );
}
