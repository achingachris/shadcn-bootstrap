"use client";

import { useState } from "react";
import { Heart, MessageCircle, Repeat2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

import styles from "./page.module.css";

const seed = [
  { id: "1", name: "Mei Lin", initials: "ML", time: "12m", body: "Pricing sheet signed off. Shipping the EU tooltip next." },
  { id: "2", name: "Samir Rahman", initials: "SR", time: "1h", body: "Frankfurt cluster is live in staging. Ready for a smoke test." },
  { id: "3", name: "Jon Park", initials: "JP", time: "3h", body: "Drafted the alpha.2 rename checklist for the docs team." },
];

const trending = ["Bootstrap 6 layers", "Chart CSS patterns", "Block design brief"];

export default function Page() {
  const [draft, setDraft] = useState("");
  const [posts, setPosts] = useState(seed);

  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "64rem" }}>
      <h1 className="visually-hidden">Feed</h1>
      <Row gutter={5}>
        <Col span={12} lg={8} className="d-flex flex-column gap-4">
          <form
            className="border p-3 d-flex gap-3"
            style={{ borderRadius: "var(--radius)" }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.trim()) return;
              setPosts((prev) => [{ id: String(Date.now()), name: "You", initials: "YA", time: "now", body: draft.trim() }, ...prev]);
              setDraft("");
            }}
          >
            <Avatar><AvatarFallback>YA</AvatarFallback></Avatar>
            <div className="flex-grow-1 d-flex flex-column gap-2">
              <label htmlFor="feed-compose" className="visually-hidden">Compose post</label>
              <Textarea id="feed-compose" rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Share an update" />
              <Button type="submit" className="align-self-end" size="sm" disabled={!draft.trim()}>Post</Button>
            </div>
          </form>

          <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
            {posts.map((p) => (
              <li key={p.id}>
                <Card>
                  <CardHeader className="d-flex flex-row align-items-center gap-3 pb-2">
                    <Avatar><AvatarFallback>{p.initials}</AvatarFallback></Avatar>
                    <div>
                      <p className="mb-0 fw-medium">{p.name}</p>
                      <p className="mb-0 fg-3 small">{p.time}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-3" style={{ lineHeight: 1.55 }}>{p.body}</p>
                    <div className="d-flex gap-2">
                      <Button type="button" size="sm" variant="ghost" aria-label="Like"><Heart size={14} /></Button>
                      <Button type="button" size="sm" variant="ghost" aria-label="Reply"><MessageCircle size={14} /></Button>
                      <Button type="button" size="sm" variant="ghost" aria-label="Repost"><Repeat2 size={14} /></Button>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </Col>
        <Col span={12} lg={4} className={styles.side}>
          <aside className="border p-3 d-flex flex-column gap-3" style={{ borderRadius: "var(--radius)" }} aria-label="Side column">
            <h2 className="h6 mb-0">Trending</h2>
            <Separator />
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
              {trending.map((t) => (
                <li key={t}>
                  <a href="#" className="text-decoration-none">{t}</a>
                </li>
              ))}
            </ul>
            <Separator />
            <p className="fg-3 small mb-0">Suggestions refresh every hour.</p>
          </aside>
        </Col>
      </Row>
    </main>
  );
}
