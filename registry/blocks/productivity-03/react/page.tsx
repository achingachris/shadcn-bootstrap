"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Progress } from "@/components/ui/progress";

type Health = "On track" | "At risk" | "Blocked";

interface Project {
  id: string;
  name: string;
  summary: string;
  health: Health;
  progress: number;
  owner: string;
  initials: string;
  due: string;
}

const projects: Project[] = [
  {
    id: "p1",
    name: "Blocks catalog",
    summary: "Ship the remaining productivity and overlay blocks.",
    health: "On track",
    progress: 72,
    owner: "Amara Osei",
    initials: "AO",
    due: "Mar 28",
  },
  {
    id: "p2",
    name: "Theme generator",
    summary: "Polish font picker and export presets.",
    health: "At risk",
    progress: 48,
    owner: "Noah Kim",
    initials: "NK",
    due: "Apr 4",
  },
  {
    id: "p3",
    name: "Docs coverage",
    summary: "Map Bootstrap 6 alpha pages to our menus.",
    health: "On track",
    progress: 81,
    owner: "Priya Nair",
    initials: "PN",
    due: "Mar 21",
  },
  {
    id: "p4",
    name: "CLI scaffolding",
    summary: "Prototype add command for React only.",
    health: "Blocked",
    progress: 22,
    owner: "Claire Dubois",
    initials: "CD",
    due: "Apr 11",
  },
];

const healthVariant: Record<Health, "default" | "secondary" | "destructive" | "outline"> = {
  "On track": "secondary",
  "At risk": "outline",
  Blocked: "destructive",
};

export default function Page() {
  const [filter, setFilter] = useState<"All" | Health>("All");
  const visible = projects.filter((p) => filter === "All" || p.health === filter);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "74rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Portfolio</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Projects
          </h1>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {(["All", "On track", "At risk", "Blocked"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={filter === item ? "secondary" : "outline"}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </Button>
          ))}
          <Button type="button" size="sm">
            <Plus size={14} aria-hidden="true" />
            New project
          </Button>
        </div>
      </header>

      {visible.length === 0 ? (
        <p className="fg-3 small mb-0 border p-5 text-center" style={{ borderRadius: "var(--radius)" }}>
          No projects match this health filter.
        </p>
      ) : (
        <Row className="g-3">
          {visible.map((project) => (
            <Col key={project.id} md={6}>
              <article className="border p-4 h-100 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }}>
                <div className="d-flex align-items-start justify-content-between gap-3">
                  <div>
                    <h2 className="h6 mb-1">{project.name}</h2>
                    <p className="fg-3 small mb-0">{project.summary}</p>
                  </div>
                  <Badge variant={healthVariant[project.health]}>{project.health}</Badge>
                </div>
                <div className="d-flex flex-column gap-2">
                  <div className="d-flex justify-content-between small">
                    <span className="fg-3">Progress</span>
                    <span className="fw-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} aria-label={`${project.name} progress`} />
                </div>
                <div className="d-flex align-items-center justify-content-between pt-1">
                  <div className="d-flex align-items-center gap-2">
                    <Avatar size="sm">
                      <AvatarFallback>{project.initials}</AvatarFallback>
                    </Avatar>
                    <span className="small">{project.owner}</span>
                  </div>
                  <span className="fg-3 small">Due {project.due}</span>
                </div>
              </article>
            </Col>
          ))}
        </Row>
      )}
    </main>
  );
}
