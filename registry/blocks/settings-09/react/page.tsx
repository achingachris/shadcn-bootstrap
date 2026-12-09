"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

type Member = {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: "Owner" | "Admin" | "Editor" | "Viewer";
  status: "Active" | "Invited";
};

const seed: Member[] = [
  { id: "1", name: "Amara Osei", email: "amara@northwind.com", initials: "AO", role: "Owner", status: "Active" },
  { id: "2", name: "Noah Kim", email: "noah@northwind.com", initials: "NK", role: "Admin", status: "Active" },
  { id: "3", name: "Priya Nair", email: "priya@northwind.com", initials: "PN", role: "Editor", status: "Active" },
  { id: "4", name: "Claire Dubois", email: "claire@northwind.com", initials: "CD", role: "Editor", status: "Active" },
  { id: "5", name: "Tomasz Kowalski", email: "tomasz@northwind.com", initials: "TK", role: "Viewer", status: "Invited" },
];

export default function Page() {
  const [members, setMembers] = useState(seed);

  return (
    <main className="min-vh-100 px-4 md:px-7 py-7 mx-auto d-flex flex-column gap-5" style={{ maxWidth: "56rem" }}>
      <header className="d-flex flex-wrap align-items-end justify-content-between gap-3 border-bottom pb-4">
        <div>
          <p className="fg-3 small mb-1">Settings</p>
          <h1 className="h2 mb-1" style={{ letterSpacing: "-0.04em" }}>
            Team members
          </h1>
          <p className="fg-3 mb-0">{members.length} people in this workspace.</p>
        </div>
        <Button type="button">Invite member</Button>
      </header>

      <div className="border" style={{ borderRadius: "var(--radius)" }}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-end"> </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="d-flex align-items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <span className="fw-medium small d-block">{member.name}</span>
                      <span className="fg-3 small">{member.email}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="small">{member.role}</TableCell>
                <TableCell>
                  <Badge variant={member.status === "Active" ? "outline" : "secondary"}>{member.status}</Badge>
                </TableCell>
                <TableCell className="text-end">
                  {member.role === "Owner" ? (
                    <span className="fg-3 small"> </span>
                  ) : (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild data-bs-placement="bottom-end" data-bs-strategy="fixed">
                        <Button type="button" variant="ghost" size="icon-sm" aria-label={`Actions for ${member.name}`}>
                          <MoreHorizontal size={16} aria-hidden="true" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Change role</DropdownMenuItem>
                        <DropdownMenuItem>Resend invite</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => setMembers((prev) => prev.filter((m) => m.id !== member.id))}
                        >
                          Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
