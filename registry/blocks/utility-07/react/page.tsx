"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";

const topics = [
  { id: "t1", title: "Invite teammates", blurb: "Roles, seats, and domain joins.", tag: "Account" },
  { id: "t2", title: "Billing and invoices", blurb: "Plans, receipts, and tax IDs.", tag: "Billing" },
  { id: "t3", title: "SSO and security", blurb: "SAML, SCIM, and session policies.", tag: "Security" },
  { id: "t4", title: "Export workspace data", blurb: "CSV, PDF, and audit logs.", tag: "Data" },
  { id: "t5", title: "Keyboard shortcuts", blurb: "Navigation and editing keys.", tag: "Product" },
  { id: "t6", title: "Dark mode and themes", blurb: "Color schemes and brand tokens.", tag: "Product" },
];

export default function Page() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.blurb.toLowerCase().includes(q) ||
        topic.tag.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto" style={{ maxWidth: "56rem" }}>
      <header className="mb-5 text-center mx-auto" style={{ maxWidth: "36rem" }}>
        <p className="fg-3 small mb-1">Help center</p>
        <h1 className="h2 mb-3" style={{ letterSpacing: "-0.04em" }}>
          How can we help?
        </h1>
        <label className="visually-hidden" htmlFor="help-search">
          Search help articles
        </label>
        <div className="position-relative">
          <Search
            size={16}
            aria-hidden="true"
            className="position-absolute top-50 translate-middle-y ms-3 fg-3"
          />
          <Input
            id="help-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles"
            style={{ paddingInlineStart: "2.25rem" }}
          />
        </div>
      </header>

      <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
        <h2 className="h5 mb-0">{query.trim() ? "Results" : "Popular topics"}</h2>
        <Badge variant="secondary">{results.length}</Badge>
      </div>

      {results.length === 0 ? (
        <p className="fg-3">No articles match "{query}".</p>
      ) : (
        <Row gutter={4}>
          {results.map((topic) => (
            <Col key={topic.id} span={12} md={6}>
              <Card className="h-100">
                <CardHeader>
                  <Badge variant="outline" className="align-self-start mb-2">
                    {topic.tag}
                  </Badge>
                  <CardTitle>{topic.title}</CardTitle>
                  <CardDescription>{topic.blurb}</CardDescription>
                  <Button type="button" variant="link" className="align-self-start px-0 mt-2">
                    Read article
                    <ArrowRight size={14} aria-hidden="true" />
                  </Button>
                </CardHeader>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </main>
  );
}
