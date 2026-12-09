"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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

const WORKSPACE = "acme-prod";

function closeDialog(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  import("bootstrap").then(({ Dialog: BsDialog }) => {
    BsDialog.getOrCreateInstance(el).hide();
  });
}

export default function Page() {
  const [confirm, setConfirm] = useState("");
  const matches = confirm === WORKSPACE;

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "40rem" }}>
        <p className="fg-3 small mb-2">Settings · Danger zone</p>
        <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
          Delete workspace
        </h1>
        <p className="fg-3 mb-6">This removes every project, member invite, and audit log for this workspace.</p>

        <Card className="border-danger">
          <CardHeader>
            <CardTitle>acme-prod</CardTitle>
            <CardDescription>14 projects · 38 members · created Jan 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <Dialog id="overlay-03-delete">
              <DialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 size={15} aria-hidden="true" />
                  Delete workspace
                </Button>
              </DialogTrigger>
              <DialogContent style={{ width: "min(100%, 26rem)" }}>
                <DialogHeader>
                  <DialogTitle>Type the workspace name</DialogTitle>
                  <DialogDescription>
                    Deleting <span className="fw-medium">{WORKSPACE}</span> cannot be undone. Type the name to enable
                    Delete.
                  </DialogDescription>
                </DialogHeader>
                <Field>
                  <FieldLabel htmlFor="confirm-name">Workspace name</FieldLabel>
                  <Input
                    id="confirm-name"
                    value={confirm}
                    onChange={(event) => setConfirm(event.target.value)}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder={WORKSPACE}
                  />
                  <FieldDescription>Must match exactly, including hyphens.</FieldDescription>
                </Field>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setConfirm("")}
                    >
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button
                    type="button"
                    variant="destructive"
                    disabled={!matches}
                    onClick={() => {
                      if (!matches) return;
                      setConfirm("");
                      closeDialog("overlay-03-delete");
                    }}
                  >
                    Delete forever
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
