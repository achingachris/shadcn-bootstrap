"use client";

import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

const customers = [
  ["Amina Otieno", "amina@northwind.co", "Team", "Active"],
  ["Samir Rahman", "samir@northwind.co", "Team", "Active"],
  ["Leila Kamau", "leila@harbor.io", "Starter", "Trial"],
  ["Jonas Berg", "jonas@berg.studio", "Team", "Paused"],
];

export default function Page() {
  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "56rem" }}>
        <p className="fg-3 small mb-2">CRM · Customers</p>
        <h1 className="h3 mb-5" style={{ letterSpacing: "-0.03em" }}>
          Accounts
        </h1>

        <div className="border-top">
          {customers.map(([name, email, plan, status], index) => (
            <div key={email} className="border-bottom py-4">
              <Row className="align-items-center" gutter={3}>
                <Col span={12} md={4}>
                  <p className="mb-0 fw-medium">{name}</p>
                  <p className="fg-3 small mb-0">{email}</p>
                </Col>
                <Col span={4} md={2}>
                  <p className="small mb-0">{plan}</p>
                </Col>
                <Col span={4} md={2}>
                  <p className="small mb-0">{status}</p>
                </Col>
                <Col span={4} md={4} className="md:text-end">
                  {index === 0 ? (
                    <Sheet id="overlay-05-edit">
                      <SheetTrigger asChild>
                        <Button size="sm" variant="outline">
                          <Pencil size={14} aria-hidden="true" />
                          Edit
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="right" className="d-flex flex-column">
                        <SheetHeader>
                          <SheetTitle>Edit customer</SheetTitle>
                          <SheetDescription>Changes apply to invoices and member invites.</SheetDescription>
                        </SheetHeader>
                        <form
                          className="d-flex flex-column flex-grow-1 gap-4 px-4 pb-2 overflow-y-auto"
                          onSubmit={(event) => event.preventDefault()}
                        >
                          <FieldGroup>
                            <Field>
                              <FieldLabel htmlFor="cust-name">Name</FieldLabel>
                              <Input id="cust-name" defaultValue={name} />
                            </Field>
                            <Field>
                              <FieldLabel htmlFor="cust-email">Email</FieldLabel>
                              <Input id="cust-email" type="email" defaultValue={email} />
                            </Field>
                            <Field>
                              <FieldLabel htmlFor="cust-company">Company</FieldLabel>
                              <Input id="cust-company" defaultValue="Northwind" />
                            </Field>
                            <Field>
                              <FieldLabel htmlFor="cust-notes">Internal notes</FieldLabel>
                              <Textarea id="cust-notes" rows={4} defaultValue="Primary billing contact for Team plan." />
                            </Field>
                          </FieldGroup>
                        </form>
                        <SheetFooter>
                          <SheetClose asChild>
                            <Button type="button" variant="outline">
                              Cancel
                            </Button>
                          </SheetClose>
                          <SheetClose asChild>
                            <Button type="button">Save changes</Button>
                          </SheetClose>
                        </SheetFooter>
                      </SheetContent>
                    </Sheet>
                  ) : (
                    <Button size="sm" variant="ghost" disabled>
                      Edit
                    </Button>
                  )}
                </Col>
              </Row>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
