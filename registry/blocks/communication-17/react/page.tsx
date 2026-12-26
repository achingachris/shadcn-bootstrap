"use client";

import { useMemo, useState } from "react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Person = { id: string; name: string; handle: string; initials: string; following: boolean };

const followersSeed: Person[] = [
  { id: "1", name: "Mei Lin", handle: "mei", initials: "ML", following: true },
  { id: "2", name: "Samir Rahman", handle: "samir", initials: "SR", following: false },
  { id: "3", name: "Jon Park", handle: "jon", initials: "JP", following: true },
  { id: "4", name: "Amina Kariuki", handle: "amina", initials: "AK", following: false },
];

const followingSeed: Person[] = [
  { id: "5", name: "Elena Voss", handle: "elena", initials: "EV", following: true },
  { id: "6", name: "Northwind", handle: "northwind", initials: "NW", following: true },
  { id: "1", name: "Mei Lin", handle: "mei", initials: "ML", following: true },
];

function PeopleList({ people, onToggle }: { people: Person[]; onToggle: (id: string) => void }) {
  if (people.length === 0) {
    return <p className="fg-3 text-center py-5 mb-0">No people match that search.</p>;
  }
  return (
    <ul className="list-unstyled mb-0">
      {people.map((p) => (
        <li key={p.id} className="d-flex align-items-center justify-content-between gap-3 border-bottom py-3">
          <div className="d-flex align-items-center gap-3 min-w-0">
            <Avatar><AvatarFallback>{p.initials}</AvatarFallback></Avatar>
            <div className="min-w-0">
              <p className="mb-0 fw-medium text-truncate">{p.name}</p>
              <p className="mb-0 fg-3 small">@{p.handle}</p>
            </div>
          </div>
          <Button type="button" size="sm" variant={p.following ? "outline" : "default"} onClick={() => onToggle(p.id)}>
            {p.following ? "Following" : "Follow"}
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  const [followers, setFollowers] = useState(followersSeed);
  const [following, setFollowing] = useState(followingSeed);
  const [q, setQ] = useState("");

  const filter = (list: Person[]) =>
    list.filter((p) => !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.handle.includes(q.toLowerCase()));

  const toggle = (list: Person[], setList: typeof setFollowers, id: string) => {
    setList(list.map((p) => (p.id === id ? { ...p, following: !p.following } : p)));
  };

  const filteredFollowers = useMemo(() => filter(followers), [followers, q]);
  const filteredFollowing = useMemo(() => filter(following), [following, q]);

  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <header>
        <p className="fg-3 small mb-1">Elena Voss</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>People</h1>
      </header>
      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search people" aria-label="Search people" />
      <Tabs defaultValue="followers">
        <TabsList aria-label="Connections" className="w-100">
          <TabsTrigger value="followers">Followers · {followers.length}</TabsTrigger>
          <TabsTrigger value="following">Following · {following.length}</TabsTrigger>
        </TabsList>
        <TabsContent value="followers" className="mt-2">
          <PeopleList people={filteredFollowers} onToggle={(id) => toggle(followers, setFollowers, id)} />
        </TabsContent>
        <TabsContent value="following" className="mt-2">
          <PeopleList people={filteredFollowing} onToggle={(id) => toggle(following, setFollowing, id)} />
        </TabsContent>
      </Tabs>
    </main>
  );
}
