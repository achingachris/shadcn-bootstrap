"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Spinner } from "@/components/ui/spinner";

import styles from "./page.module.css";

export default function Page() {
  const [saving, setSaving] = useState(false);
  const [sectionLoading, setSectionLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(false);

  useEffect(() => {
    if (!sectionLoading) return;
    const timer = window.setTimeout(() => setSectionLoading(false), 1800);
    return () => window.clearTimeout(timer);
  }, [sectionLoading]);

  useEffect(() => {
    if (!pageLoading) return;
    const timer = window.setTimeout(() => setPageLoading(false), 1600);
    return () => window.clearTimeout(timer);
  }, [pageLoading]);

  return (
    <main className="min-vh-100 px-7 py-9 position-relative">
      <div className="mx-auto" style={{ maxWidth: "48rem" }}>
        <p className="fg-3 small mb-2">Reports · Export</p>
        <h1 className="h3 mb-5" style={{ letterSpacing: "-0.03em" }}>
          Usage export
        </h1>

        <Row gutter={4}>
          <Col span={12} md={5}>
            <Card>
              <CardHeader>
                <CardTitle>Queue export</CardTitle>
                <CardDescription>Button spinner while the job is accepted.</CardDescription>
              </CardHeader>
              <CardContent className="d-flex flex-column gap-3">
                <Button
                  disabled={saving}
                  onClick={() => {
                    setSaving(true);
                    window.setTimeout(() => setSaving(false), 1400);
                  }}
                >
                  {saving ? <Spinner className="me-1" /> : null}
                  {saving ? "Queuing…" : "Start export"}
                </Button>
                <Button variant="outline" onClick={() => setSectionLoading(true)}>
                  Reload section
                </Button>
                <Button variant="ghost" onClick={() => setPageLoading(true)}>
                  Full-page refresh
                </Button>
              </CardContent>
            </Card>
          </Col>
          <Col span={12} md={7}>
            <div className={`border rounded-3 p-4 ${styles.sectionLoading}`}>
              {sectionLoading ? (
                <div className={styles.sectionSpinner} role="status" aria-live="polite">
                  <div className="d-flex flex-column align-items-center gap-2">
                    <Spinner />
                    <span className="small fg-3">Loading chart…</span>
                  </div>
                </div>
              ) : (
                <>
                  <p className="small fw-medium mb-2">Last 7 days</p>
                  <p className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
                    12,480
                  </p>
                  <p className="fg-3 small mb-0">API calls · ready to export</p>
                </>
              )}
            </div>
          </Col>
        </Row>
      </div>

      {pageLoading ? (
        <div className={styles.pageOverlay} role="alert" aria-live="assertive">
          <div className="d-flex flex-column align-items-center gap-3 border rounded-3 bg-body p-5">
            <Spinner />
            <p className="mb-0 small">Refreshing report…</p>
          </div>
        </div>
      ) : null}
    </main>
  );
}
