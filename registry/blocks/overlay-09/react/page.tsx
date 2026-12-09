"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

export default function Page() {
  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "36rem" }}>
        <p className="fg-3 small mb-2">Activity · Project</p>
        <h1 className="h3 mb-5" style={{ letterSpacing: "-0.03em" }}>
          Recent updates
        </h1>

        <ol className="list-unstyled border-top mb-0">
          <li className="border-bottom py-4">
            <p className="mb-1">
              <HoverCard openDelay={200} closeDelay={150}>
                <HoverCardTrigger href="#" className="fw-medium text-decoration-none">
                  Amina Otieno
                </HoverCardTrigger>
                <HoverCardContent side="top" align="start" style={{ width: "18rem" }}>
                  <div className="d-flex gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg" alt="" />
                      <AvatarFallback>AO</AvatarFallback>
                    </Avatar>
                    <div className="d-flex flex-column gap-2">
                      <div>
                        <p className="mb-0 fw-medium">Amina Otieno</p>
                        <p className="fg-3 small mb-0">Product · Nairobi</p>
                      </div>
                      <Badge variant="secondary" className="align-self-start">
                        Online
                      </Badge>
                      <Button size="sm" variant="outline" asChild>
                        <a href="#">View profile</a>
                      </Button>
                    </div>
                  </div>
                </HoverCardContent>
              </HoverCard>{" "}
              merged the billing export branch.
            </p>
            <p className="fg-3 small mb-0">2 hours ago</p>
          </li>
          <li className="border-bottom py-4">
            <p className="mb-1">
              <span className="fw-medium">Samir Rahman</span> left a comment on Invoice CSV.
            </p>
            <p className="fg-3 small mb-0">Yesterday</p>
          </li>
          <li className="border-bottom py-4">
            <p className="mb-1">
              <span className="fw-medium">Leila Kamau</span> invited three viewers.
            </p>
            <p className="fg-3 small mb-0">Monday</p>
          </li>
        </ol>
      </div>
    </main>
  );
}
