"use client";

import { useState } from "react";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

const inbox = [
  { id: "i1", from: "Legal", subject: "EU residency sign-off", when: "10:14" },
  { id: "i2", from: "Ops", subject: "Staging webhook rotation", when: "09:41" },
  { id: "i3", from: "Billing", subject: "Q2 usage summary draft", when: "Yesterday" },
  { id: "i4", from: "Design", subject: "Mobile shell review notes", when: "Yesterday" },
  { id: "i5", from: "Support", subject: "Escalation queue digest", when: "Mon" },
  { id: "i6", from: "Security", subject: "SSO policy reminder", when: "Mon" },
  { id: "i7", from: "Research", subject: "Interview synthesis pack", when: "Sun" },
  { id: "i8", from: "Finance", subject: "Receipt export ready", when: "Sun" },
];

export default function Page() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <main className="min-vh-100 d-flex align-items-center justify-content-center p-4 bg-1">
      <div className={styles.frame} role="group" aria-label="Phone preview">
        <div
          className={styles.scroll}
          onScroll={(event) => setCollapsed(event.currentTarget.scrollTop > 48)}
        >
          <header className={`${styles.compactBar} ${collapsed ? styles.compactBarOn : ""}`}>
            <span className={`${styles.compactTitle} ${collapsed ? styles.compactTitleOn : ""}`}>
              Inbox
            </span>
            <Button type="button" size="icon-sm" variant="ghost" aria-label="Search inbox">
              <Search size={16} aria-hidden="true" />
            </Button>
          </header>

          <h1 className={styles.largeTitle}>Inbox</h1>
          <p className="px-3 fg-3 small mb-3">
            Scroll to collapse the large title into the compact bar.
          </p>

          <ul className="list-unstyled mb-0 px-3 pb-4">
            {inbox.map((item, index) => (
              <li
                key={item.id}
                className={`py-3 d-flex align-items-start justify-content-between gap-3 ${index > 0 ? "border-top" : ""}`}
              >
                <div>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span className="fw-medium">{item.from}</span>
                    {index < 2 ? <Badge variant="secondary">New</Badge> : null}
                  </div>
                  <p className="mb-0 small">{item.subject}</p>
                </div>
                <span className="fg-3 small flex-shrink-0">{item.when}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
