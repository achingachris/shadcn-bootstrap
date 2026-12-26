"use client";

import * as React from "react";
import { Bell, House, Search, User } from "lucide-react";

import styles from "./tab-bar.module.css";

const tabs = [
  { id: "home", label: "Home", icon: House, body: "A short home. The bar stays at the bottom of the screen, not of the page." },
  { id: "search", label: "Search", icon: Search, body: "Search people, projects, and files without leaving the app." },
  { id: "alerts", label: "Alerts", icon: Bell, body: "Two new comments on the website redesign." },
  { id: "profile", label: "Profile", icon: User, body: "Amina Okonkwo, Acme. The current tab is announced to assistive tech." },
];

export function TabBar() {
  const [current, setCurrent] = React.useState(tabs[0].id);
  const tab = tabs.find((item) => item.id === current) ?? tabs[0];

  return (
    <main className="d-flex min-vh-100 align-items-center justify-content-center p-4 bg-1">
      <div className={styles.phone}>
        <header className="d-flex align-items-center border-bottom px-4" style={{ height: "3.5rem" }}>
          <h1 className="fs-md fw-medium lh-md mb-0">{tab.label}</h1>
        </header>
        <div className={styles.body}>
          <p className="mb-0">{tab.body}</p>
        </div>
        <nav className={styles.bar} aria-label="Primary">
          {tabs.map((item) => {
            const selected = item.id === current;
            return (
              <button
                key={item.id}
                type="button"
                className={styles.tab}
                aria-current={selected ? "page" : undefined}
                onClick={() => setCurrent(item.id)}
              >
                <item.icon aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </main>
  );
}
