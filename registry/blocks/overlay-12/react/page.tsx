"use client";

import { useId, useState } from "react";
import { CheckCircle2, LoaderCircle, TriangleAlert, Undo2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Toast, ToastAction, ToastClose, ToastDescription, ToastTitle, Toaster } from "@/components/ui/toast";

type ToastKind = "success" | "error" | "undo" | "pending";

type ToastItem = {
  id: string;
  kind: ToastKind;
};

export default function Page() {
  const prefix = useId().replace(/[^\w-]/g, "");
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  function push(kind: ToastKind) {
    const id = `${prefix}-${kind}-${Date.now()}`;
    setToasts((current) => [...current, { id, kind }]);
  }

  function dismiss(id: string) {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "44rem" }}>
        <p className="fg-3 small mb-2">Settings · Notifications</p>
        <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
          Toast playground
        </h1>
        <p className="fg-3 mb-6">Trigger each kind against a normal settings card backdrop.</p>

        <Card>
          <CardHeader>
            <CardTitle>Account email</CardTitle>
            <CardDescription>amina@northwind.co · verified</CardDescription>
          </CardHeader>
          <CardContent>
            <Row gutter={3}>
              <Col span={6} md={3}>
                <Button className="w-100" variant="outline" onClick={() => push("success")}>
                  Success
                </Button>
              </Col>
              <Col span={6} md={3}>
                <Button className="w-100" variant="outline" onClick={() => push("error")}>
                  Error
                </Button>
              </Col>
              <Col span={6} md={3}>
                <Button className="w-100" variant="outline" onClick={() => push("undo")}>
                  Undo
                </Button>
              </Col>
              <Col span={6} md={3}>
                <Button className="w-100" variant="outline" onClick={() => push("pending")}>
                  Pending
                </Button>
              </Col>
            </Row>
          </CardContent>
        </Card>
      </div>

      <Toaster position="bottom-right">
        {toasts.map((toast) => {
          if (toast.kind === "success") {
            return (
              <Toast key={toast.id} variant="success">
                <CheckCircle2 aria-hidden="true" />
                <ToastTitle>Preferences saved</ToastTitle>
                <ToastDescription>Email digests update on the next send.</ToastDescription>
                <ToastClose onClick={() => dismiss(toast.id)} />
              </Toast>
            );
          }
          if (toast.kind === "error") {
            return (
              <Toast key={toast.id} variant="error">
                <TriangleAlert aria-hidden="true" />
                <ToastTitle>Could not save</ToastTitle>
                <ToastDescription>Check your connection and try again.</ToastDescription>
                <ToastClose onClick={() => dismiss(toast.id)} />
              </Toast>
            );
          }
          if (toast.kind === "undo") {
            return (
              <Toast key={toast.id}>
                <Undo2 aria-hidden="true" />
                <ToastTitle>Filter archived</ToastTitle>
                <ToastDescription>Removed from the default inbox view.</ToastDescription>
                <ToastAction
                  onClick={() => {
                    dismiss(toast.id);
                  }}
                >
                  Undo
                </ToastAction>
              </Toast>
            );
          }
          return (
            <Toast key={toast.id} variant="info">
              <LoaderCircle className="spinner-rotate" aria-hidden="true" />
              <ToastTitle>Publishing changes…</ToastTitle>
              <ToastDescription>This usually finishes in a few seconds.</ToastDescription>
              <ToastClose onClick={() => dismiss(toast.id)} />
            </Toast>
          );
        })}
      </Toaster>
    </main>
  );
}
