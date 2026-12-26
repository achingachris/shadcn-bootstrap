"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Col, Row } from "@/components/ui/grid";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const sampleResponse = `{
  "ok": true,
  "data": {
    "id": "dep_1842",
    "status": "ready",
    "durationMs": 41200
  }
}`;

export default function Page() {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("https://api.example.com/v1/deployments/dep_1842");
  const [headers, setHeaders] = useState('{\n  "Authorization": "Bearer ••••••••"\n}');
  const [body, setBody] = useState('{\n  "force": false\n}');
  const [response, setResponse] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const send = () => {
    setLoading(true);
    window.setTimeout(() => {
      setStatus("200 OK");
      setResponse(sampleResponse);
      setLoading(false);
    }, 400);
  };

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header>
        <p className="fg-3 small mb-1">Developer tools</p>
        <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
          API playground
        </h1>
      </header>

      <div className="d-flex flex-wrap gap-2">
        <NativeSelect
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          aria-label="HTTP method"
          style={{ width: "7rem" }}
        >
          {["GET", "POST", "PUT", "PATCH", "DELETE"].map((item) => (
            <NativeSelectOption key={item} value={item}>
              {item}
            </NativeSelectOption>
          ))}
        </NativeSelect>
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-label="Request URL"
          className="flex-grow-1"
          style={{ minWidth: "16rem" }}
        />
        <Button type="button" size="sm" onClick={send} disabled={loading || !url.trim()}>
          <Send size={14} aria-hidden="true" />
          {loading ? "Sending..." : "Send"}
        </Button>
      </div>

      <Row className="g-4">
        <Col lg={6}>
          <Tabs defaultValue="headers">
            <TabsList aria-label="Request">
              <TabsTrigger value="headers">Headers</TabsTrigger>
              <TabsTrigger value="body">Body</TabsTrigger>
            </TabsList>
            <TabsContent value="headers" className="pt-3">
              <Field>
                <FieldLabel htmlFor="api-headers">Request headers</FieldLabel>
                <Textarea
                  id="api-headers"
                  rows={12}
                  value={headers}
                  onChange={(e) => setHeaders(e.target.value)}
                  className="font-monospace"
                  style={{ fontSize: "0.8125rem" }}
                />
              </Field>
            </TabsContent>
            <TabsContent value="body" className="pt-3">
              <Field>
                <FieldLabel htmlFor="api-body">Request body</FieldLabel>
                <Textarea
                  id="api-body"
                  rows={12}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="font-monospace"
                  disabled={method === "GET"}
                  style={{ fontSize: "0.8125rem" }}
                />
              </Field>
            </TabsContent>
          </Tabs>
        </Col>

        <Col lg={6}>
          <section className="border h-100 d-flex flex-column" style={{ borderRadius: "var(--radius)" }}>
            <div className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
              <h2 className="h6 mb-0">Response</h2>
              {status ? <Badge variant="outline">{status}</Badge> : <span className="fg-3 small">Waiting</span>}
            </div>
            <pre
              dir="ltr"
              className="flex-grow-1 mb-0 p-4 font-monospace small overflow-auto"
              style={{ whiteSpace: "pre-wrap", minHeight: "16rem" }}
            >
              {response || "Send a request to inspect the response body."}
            </pre>
          </section>
        </Col>
      </Row>
    </main>
  );
}
