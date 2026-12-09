"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";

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

export default function Page() {
  const [visible, setVisible] = useState(true);
  const [reloaded, setReloaded] = useState(false);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "42rem" }}>
      <header>
        <p className="fg-3 small mb-1">Releases</p>
        <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
          Update available
        </h1>
        <p className="fg-3 mb-0">Offer a reload path and a short list of what changed.</p>
      </header>

      {visible ? (
        <Alert>
          <AlertTitle className="d-flex align-items-center gap-2">
            <RefreshCw size={16} aria-hidden="true" />
            Version 0.0.6 is ready
          </AlertTitle>
          <AlertDescription>
            Reload to pick up performance fixes and the new print styles. Unsaved drafts stay in local storage.
          </AlertDescription>
          <div className="d-flex flex-wrap gap-2 mt-3">
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setReloaded(true);
                setVisible(false);
              }}
            >
              Reload now
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button type="button" size="sm" variant="outline">
                  Release notes
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>0.0.6 release notes</DialogTitle>
                  <DialogDescription>Shipped to all workspaces on this channel.</DialogDescription>
                </DialogHeader>
                <ul className="mb-0 ps-4">
                  <li>Faster first paint on dashboard shells</li>
                  <li>Print styles for document views</li>
                  <li>Accessibility contrast presets</li>
                </ul>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Close
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button type="button" size="sm" variant="ghost" onClick={() => setVisible(false)}>
              Later
            </Button>
          </div>
        </Alert>
      ) : null}

      <section className="border rounded-4 p-4">
        <h2 className="h5 mb-2">Workspace</h2>
        <p className="fg-3 small mb-0" role="status">
          {reloaded
            ? "App reloaded onto 0.0.6."
            : visible
              ? "You are still on the previous build."
              : "Update dismissed for this session."}
        </p>
        {!visible ? (
          <Button type="button" className="mt-3" variant="outline" size="sm" onClick={() => setVisible(true)}>
            Show banner again
          </Button>
        ) : null}
      </section>
    </main>
  );
}
