"use client";

import { useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function Page() {
  const [transferEmail, setTransferEmail] = useState("");
  const [confirmName, setConfirmName] = useState("");
  const [transferred, setTransferred] = useState(false);
  const [deleted, setDeleted] = useState(false);

  if (deleted) {
    return (
      <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex align-items-center" style={{ maxWidth: "32rem" }}>
        <Alert variant="destructive" className="w-100">
          <AlertTitle>Workspace scheduled for deletion</AlertTitle>
          <AlertDescription>
            Northwind will be permanently removed in 14 days. Contact support if this was a mistake.
          </AlertDescription>
        </Alert>
      </main>
    );
  }

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "42rem" }}>
      <header className="border-bottom pb-4">
        <p className="fg-3 small mb-1">Settings</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Danger zone
        </h1>
        <p className="fg-3 mb-0">Transfer ownership or permanently delete this workspace.</p>
      </header>

      {transferred ? (
        <Alert>
          <AlertTitle>Transfer initiated</AlertTitle>
          <AlertDescription>
            An ownership invite was sent to {transferEmail}. You remain owner until they accept.
          </AlertDescription>
        </Alert>
      ) : null}

      <section className="border p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
        <div>
          <h2 className="h5 mb-1">Transfer ownership</h2>
          <p className="fg-3 small mb-0">
            Move the Owner role to another active admin. You will become an Admin afterward.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" variant="outline" className="align-self-start">
              Transfer workspace
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Transfer Northwind</DialogTitle>
              <DialogDescription>Enter the email of an existing Admin who should become Owner.</DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor="transfer-email">New owner email</FieldLabel>
              <Input
                id="transfer-email"
                type="email"
                value={transferEmail}
                onChange={(event) => setTransferEmail(event.target.value)}
                placeholder="admin@northwind.com"
                autoComplete="email"
              />
            </Field>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button
                  type="button"
                  disabled={!transferEmail.includes("@")}
                  onClick={() => setTransferred(true)}
                >
                  Send transfer invite
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      <section className="border border-danger p-4 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
        <div>
          <h2 className="h5 mb-1">Delete workspace</h2>
          <p className="fg-3 small mb-0">
            Deletes projects, members, invoices, and audit history after a 14-day grace period. This cannot be undone
            after that window.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" variant="destructive" className="align-self-start">
              Delete workspace
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Northwind?</DialogTitle>
              <DialogDescription>
                Type the workspace name to confirm. Billing stops at the end of the current period.
              </DialogDescription>
            </DialogHeader>
            <Field>
              <FieldLabel htmlFor="confirm-name">Workspace name</FieldLabel>
              <Input
                id="confirm-name"
                value={confirmName}
                onChange={(event) => setConfirmName(event.target.value)}
                placeholder="Northwind"
                autoComplete="off"
              />
              <FieldDescription>Enter Northwind exactly.</FieldDescription>
            </Field>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Keep workspace
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={confirmName !== "Northwind"}
                  onClick={() => setDeleted(true)}
                >
                  Delete permanently
                </Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>
    </main>
  );
}
