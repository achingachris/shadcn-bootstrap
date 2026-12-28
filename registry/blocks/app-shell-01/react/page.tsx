"use client";

import { useState } from "react";
import { Activity, Folder, Home, Layers, Menu, Plus, Search, Settings, Users } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import styles from "./page.module.css";

const navItems = [
  { id: "overview", label: "Overview", icon: Home, count: null },
  { id: "projects", label: "Projects", icon: Folder, count: 12 },
  { id: "reviews", label: "Reviews", icon: Layers, count: 4 },
  { id: "activity", label: "Activity", icon: Activity, count: null },
  { id: "members", label: "Members", icon: Users, count: 14 },
  { id: "settings", label: "Settings", icon: Settings, count: null },
];

const rows = [
  { name: "Q3 Launch Brief", owner: "Amina Okonkwo", status: "In review", updated: "12m ago" },
  { name: "Billing Portal Refresh", owner: "Samir Rahman", status: "Approved", updated: "2h ago" },
  { name: "Guest Link Expiry", owner: "Mei Lin", status: "Draft", updated: "Yesterday" },
  { name: "API Rate Policy", owner: "Jordan Kim", status: "In review", updated: "2d ago" },
];

export default function Page() {
  const [active, setActive] = useState("projects");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={styles.shell} data-collapsed={collapsed ? "true" : undefined}>
      <aside className={styles.sidebar} aria-label="Workspace navigation">
        <div className="d-flex align-items-center justify-content-between gap-2 px-3 py-3 border-bottom">
          {!collapsed ? <span className="fw-semibold">Northwind</span> : null}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((value) => !value)}
          >
            <Menu size={16} aria-hidden="true" />
          </Button>
        </div>

        <nav className="p-2 flex-grow-1 d-flex flex-column gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const current = active === item.id;
            return (
              <Button
                key={item.id}
                type="button"
                aria-current={current ? "page" : undefined}
                onClick={() => setActive(item.id)}
                variant="ghost"
                className="w-100 justify-content-between px-2"
                style={
                  current
                    ? { background: "var(--foreground)", color: "var(--background)" }
                    : undefined
                }
              >
                <span className="d-flex align-items-center gap-2 text-truncate">
                  <Icon size={16} aria-hidden="true" />
                  {!collapsed ? <span>{item.label}</span> : null}
                </span>
                {!collapsed && item.count !== null ? (
                  <span className="small" style={{ opacity: 0.72, fontVariantNumeric: "tabular-nums" }}>
                    {item.count}
                  </span>
                ) : null}
              </Button>
            );
          })}
        </nav>

        <div className="p-3 border-top d-flex align-items-center gap-2">
          <Avatar size="sm">
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          {!collapsed ? (
            <div className="min-w-0">
              <p className="mb-0 small fw-medium text-truncate">Amina Okonkwo</p>
              <p className="mb-0 fg-3 text-truncate" style={{ fontSize: "0.75rem" }}>
                Editor
              </p>
            </div>
          ) : null}
        </div>
      </aside>

      <div className="d-flex flex-column min-w-0 flex-grow-1">
        <header className="d-flex flex-wrap align-items-center justify-content-between gap-3 px-4 py-3 border-bottom bg-body">
          <div className="d-flex align-items-center gap-2 flex-grow-1" style={{ maxWidth: "22rem" }}>
            <Search size={15} className="fg-3 flex-shrink-0" aria-hidden="true" />
            <Input aria-label="Search workspace" placeholder="Search projects, notes, people" className="border-0 shadow-none px-1" />
          </div>
          <Button type="button" size="sm">
            <Plus size={14} aria-hidden="true" />
            New project
          </Button>
        </header>

        <main className="p-5 flex-grow-1">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
            <div>
              <p className="fg-3 small mb-1">Workspace</p>
              <h1 className="h3 mb-0 text-capitalize" style={{ letterSpacing: "-0.03em" }}>
                {active}
              </h1>
            </div>
            <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
              {rows.length} active briefs
            </span>
          </div>

          <ul className="list-unstyled mb-0">
            {rows.map((row) => (
              <li key={row.name} className="border-top py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div>
                  <p className="mb-0 fw-medium">{row.name}</p>
                  <p className="fg-3 small mb-0">{row.owner}</p>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <Badge variant={row.status === "Approved" ? "default" : "outline"}>{row.status}</Badge>
                  <span className="fg-3 small" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {row.updated}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  );
}
