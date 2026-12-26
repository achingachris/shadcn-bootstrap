"use client";

import { useState } from "react";
import { CheckCircle2, Circle, LoaderCircle, XCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";

type JobStatus = "success" | "running" | "failed" | "pending";

interface Job {
  id: string;
  name: string;
  stage: string;
  status: JobStatus;
  duration: string;
  log: string;
}

const jobs: Job[] = [
  {
    id: "j1",
    name: "Install",
    stage: "Setup",
    status: "success",
    duration: "18s",
    log: "$ npm ci\nadded 842 packages in 17s\n",
  },
  {
    id: "j2",
    name: "Lint",
    stage: "Verify",
    status: "success",
    duration: "24s",
    log: "$ npm run lint\n✔ No stylelint issues\n",
  },
  {
    id: "j3",
    name: "Typecheck",
    stage: "Verify",
    status: "running",
    duration: "-",
    log: "$ npm run typecheck\nChecking React…\n",
  },
  {
    id: "j4",
    name: "Docs build",
    stage: "Build",
    status: "pending",
    duration: "-",
    log: "Waiting for Typecheck…\n",
  },
  {
    id: "j5",
    name: "Publish dry-run",
    stage: "Release",
    status: "pending",
    duration: "-",
    log: "Waiting for Docs build…\n",
  },
];

const stages = ["Setup", "Verify", "Build", "Release"];

const statusIcon: Record<JobStatus, React.ReactNode> = {
  success: <CheckCircle2 size={14} aria-hidden="true" />,
  running: <LoaderCircle size={14} aria-hidden="true" />,
  failed: <XCircle size={14} aria-hidden="true" />,
  pending: <Circle size={14} aria-hidden="true" />,
};

export default function Page() {
  const [selectedId, setSelectedId] = useState("j3");
  const selected = jobs.find((job) => job.id === selectedId) ?? jobs[0];

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Pipeline · #1842</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            CI pipeline
          </h1>
        </div>
        <Badge variant="outline">Running</Badge>
      </header>

      <div className="d-flex flex-wrap gap-2">
        {stages.map((stage) => {
          const stageJobs = jobs.filter((job) => job.stage === stage);
          const failed = stageJobs.some((job) => job.status === "failed");
          const running = stageJobs.some((job) => job.status === "running");
          const done = stageJobs.every((job) => job.status === "success");
          return (
            <div key={stage} className="border px-3 py-2 d-flex align-items-center gap-2" style={{ borderRadius: "var(--radius)" }}>
              <span className="small fw-medium">{stage}</span>
              <Badge variant={failed ? "destructive" : done ? "secondary" : "outline"}>
                {failed ? "Failed" : running ? "Running" : done ? "Passed" : "Queued"}
              </Badge>
            </div>
          );
        })}
      </div>

      <Row className="g-4">
        <Col lg={5}>
          <ul className="list-unstyled mb-0 border" style={{ borderRadius: "var(--radius)" }}>
            {jobs.map((job, idx) => (
              <li key={job.id} className={idx > 0 ? "border-top" : ""}>
                <button
                  type="button"
                  aria-current={job.id === selected.id ? "true" : undefined}
                  onClick={() => setSelectedId(job.id)}
                  className={`w-100 text-start border-0 p-3 d-flex align-items-center justify-content-between gap-3 ${
                    job.id === selected.id ? "bg-1" : "bg-transparent"
                  }`}
                  style={{ cursor: "pointer" }}
                >
                  <span className="d-flex align-items-center gap-2 small">
                    {statusIcon[job.status]}
                    <span>
                      <span className="fw-medium d-block">{job.name}</span>
                      <span className="fg-3" style={{ fontSize: "0.75rem" }}>
                        {job.stage}
                      </span>
                    </span>
                  </span>
                  <span className="font-monospace fg-3" style={{ fontSize: "0.75rem" }}>
                    {job.duration}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Col>

        <Col lg={7}>
          <section className="border h-100 d-flex flex-column" style={{ borderRadius: "var(--radius)" }}>
            <div className="px-4 py-3 border-bottom d-flex align-items-center justify-content-between gap-2">
              <h2 className="h6 mb-0">Logs · {selected.name}</h2>
              <Button type="button" size="sm" variant="outline">
                Download
              </Button>
            </div>
            <pre
              dir="ltr"
              className="mb-0 p-4 font-monospace small flex-grow-1 overflow-auto bg-1"
              style={{ whiteSpace: "pre-wrap", minHeight: "16rem", borderRadius: "0 0 var(--radius) var(--radius)" }}
            >
              {selected.log}
            </pre>
          </section>
        </Col>
      </Row>
    </main>
  );
}
