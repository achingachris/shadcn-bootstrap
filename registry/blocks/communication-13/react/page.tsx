"use client";

import { useState } from "react";
import { Bell } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Item = { id: string; name: string; initials: string; text: string; time: string; unread: boolean; kind: "all" | "mentions" };

const seed: Item[] = [
  { id: "1", name: "Mei Lin", initials: "ML", text: "mentioned you in Pricing copy", time: "2m", unread: true, kind: "mentions" },
  { id: "2", name: "Design critique", initials: "DC", text: "New message in the thread", time: "18m", unread: true, kind: "all" },
  { id: "3", name: "Samir Rahman", initials: "SR", text: "accepted your invite", time: "1h", unread: false, kind: "all" },
  { id: "4", name: "Elena Voss", initials: "EV", text: "mentioned you in Cover review", time: "3h", unread: true, kind: "mentions" },
];

export default function Page() {
  const [items, setItems] = useState(seed);
  const unread = items.filter((i) => i.unread).length;

  const list = (kind: "all" | "mentions") =>
    items.filter((i) => (kind === "all" ? true : i.kind === "mentions"));

  return (
    <main className="p-4 md:p-7 d-flex justify-content-center">
      <DropdownMenu>
        <DropdownMenuTrigger asChild data-bs-placement="bottom-end" data-bs-strategy="fixed">
          <Button type="button" variant="outline" className="position-relative" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}>
            <Bell size={16} aria-hidden="true" />
            Notifications
            {unread > 0 ? (
              <Badge className="ms-1">{unread}</Badge>
            ) : null}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="p-0" style={{ width: "22rem" }}>
          <div className="px-3 py-2 d-flex align-items-center justify-content-between">
            <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={unread === 0}
              onClick={() => setItems((prev) => prev.map((i) => ({ ...i, unread: false })))}
            >
              Mark all read
            </Button>
          </div>
          <DropdownMenuSeparator className="my-0" />
          <Tabs defaultValue="all" className="px-2 pb-2 pt-2">
            <TabsList className="w-100">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="mentions">Mentions</TabsTrigger>
            </TabsList>
            {(["all", "mentions"] as const).map((tab) => (
              <TabsContent key={tab} value={tab} className="mt-2">
                <ul className="list-unstyled mb-0">
                  {list(tab).length === 0 ? (
                    <li className="px-2 py-4 text-center fg-3 small">You are caught up.</li>
                  ) : (
                    list(tab).map((i) => (
                      <li key={i.id}>
                        <button
                          type="button"
                          className="w-100 border-0 text-start d-flex gap-3 px-2 py-2"
                          style={{ background: i.unread ? "var(--muted)" : "transparent", color: "var(--foreground)", borderRadius: "var(--radius)", cursor: "pointer" }}
                          onClick={() => setItems((prev) => prev.map((x) => (x.id === i.id ? { ...x, unread: false } : x)))}
                        >
                          <Avatar><AvatarFallback>{i.initials}</AvatarFallback></Avatar>
                          <span className="min-w-0">
                            <span className="d-block small">
                              <strong>{i.name}</strong> {i.text}
                            </span>
                            <span className="fg-3" style={{ fontSize: "0.75rem" }}>{i.time}</span>
                          </span>
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </DropdownMenuContent>
      </DropdownMenu>
    </main>
  );
}
