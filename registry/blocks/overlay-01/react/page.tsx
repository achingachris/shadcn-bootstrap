"use client";

import { Archive } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";

export default function Page() {
  return (
    <main className="min-vh-100 px-7 py-9" style={{ background: "var(--background)" }}>
      <div className="mx-auto" style={{ maxWidth: "42rem" }}>
        <p className="fg-3 small mb-2">Projects · Northwind</p>
        <h1 className="h3 mb-2" style={{ letterSpacing: "-0.03em" }}>
          Archive project
        </h1>
        <p className="fg-3 mb-6">
          Archiving hides the project from active lists. Members keep read access until you restore it.
        </p>

        <Card>
          <CardHeader>
            <CardTitle>Northwind billing</CardTitle>
            <CardDescription>12 members · last activity 2 hours ago</CardDescription>
          </CardHeader>
          <CardContent className="d-flex flex-column gap-4">
            <Row gutter={4} className="small">
              <Col span={6}>
                <p className="fg-3 mb-1">Plan</p>
                <p className="mb-0 fw-medium">Team</p>
              </Col>
              <Col span={6}>
                <p className="fg-3 mb-1">Storage</p>
                <p className="mb-0 fw-medium">4.2 GB of 50 GB</p>
              </Col>
            </Row>

            <AlertDialog id="overlay-01-confirm">
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="align-self-start">
                  <Archive size={15} aria-hidden="true" />
                  Archive project
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent size="sm">
                <AlertDialogHeader>
                  <AlertDialogTitle>Archive Northwind billing?</AlertDialogTitle>
                  <AlertDialogDescription>
                    The project leaves active lists. You can restore it any time from Archived projects.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Archive project</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
