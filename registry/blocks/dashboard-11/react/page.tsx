import { Plus } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const members = [
  { name: "Amara Osei", initials: "AO", role: "Staff Engineer", squad: "Core", load: 85, status: "Online", tasks: 6 },
  { name: "Noah Kim", initials: "NK", role: "Product Designer", squad: "Design Systems", load: 62, status: "Online", tasks: 4 },
  { name: "Priya Nair", initials: "PN", role: "Engineering Lead", squad: "Billing", load: 94, status: "In review", tasks: 8 },
  { name: "Tomasz Kowalski", initials: "TK", role: "SRE", squad: "Infrastructure", load: 48, status: "On call", tasks: 3 },
  { name: "Claire Dubois", initials: "CD", role: "Frontend Engineer", squad: "Design Systems", load: 70, status: "Away", tasks: 5 },
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "70rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3">
        <div>
          <p className="fg-3 small mb-1">Engineering · 5 active</p>
          <h1 className="h2 mb-0" style={{ letterSpacing: "-0.04em" }}>
            Team overview
          </h1>
        </div>
        <Button size="sm">
          <Plus size={14} aria-hidden="true" />
          Invite member
        </Button>
      </header>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table aria-label="Team overview">
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Squad</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-end">Open tasks</TableHead>
              <TableHead style={{ minWidth: "11rem" }}>Sprint load</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member) => (
              <TableRow key={member.name}>
                <TableCell>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <span className="fw-medium d-block">{member.name}</span>
                      <span className="fg-3 small">{member.role}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="fg-3 small">{member.squad}</TableCell>
                <TableCell>
                  <Badge variant={member.status === "On call" ? "default" : member.status === "Away" ? "outline" : "secondary"}>
                    {member.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-end font-monospace">{member.tasks}</TableCell>
                <TableCell>
                  <div className="d-flex align-items-center gap-2">
                    <Progress value={member.load} aria-label={`${member.name} sprint load ${member.load}%`} />
                    <span className="fg-3 small font-monospace" style={{ minWidth: "2.5rem", textAlign: "end" }}>
                      {member.load}%
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
