"use client";

import { ExternalLink, Repeat2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Image } from "@/components/ui/image";

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto d-flex flex-column gap-4" style={{ maxWidth: "36rem" }}>
      <header>
        <p className="fg-3 small mb-1">Gallery</p>
        <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>Post cards</h1>
      </header>

      <Card>
        <CardHeader className="d-flex flex-row gap-3 align-items-center">
          <Avatar><AvatarFallback>ML</AvatarFallback></Avatar>
          <div>
            <CardTitle className="h6 mb-0">Mei Lin</CardTitle>
            <CardDescription className="mb-0">Text · 20m</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="mb-0" style={{ lineHeight: 1.55 }}>Signed off on Q3 pricing. Next up: the EU tax tooltip.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="d-flex flex-row gap-3 align-items-center">
          <Avatar><AvatarFallback>EV</AvatarFallback></Avatar>
          <div>
            <CardTitle className="h6 mb-0">Elena Voss</CardTitle>
            <CardDescription className="mb-0">Image · 1h</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="d-flex flex-column gap-3">
          <p className="mb-0">Cover lockup, dark mode pass.</p>
          <Image fluid src="/placeholder.svg" alt="Cover design preview" className="w-100 border" style={{ aspectRatio: "16/9", objectFit: "cover", borderRadius: "var(--radius)" }} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="d-flex flex-row gap-3 align-items-center">
          <Avatar><AvatarFallback>JP</AvatarFallback></Avatar>
          <div>
            <CardTitle className="h6 mb-0">Jon Park</CardTitle>
            <CardDescription className="mb-0">Link · 3h</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <a href="#" className="text-decoration-none text-body border d-block overflow-hidden" style={{ borderRadius: "var(--radius)" }}>
            <Image fluid src="/placeholder.svg" alt="" className="w-100" style={{ height: "7rem", objectFit: "cover" }} />
            <div className="p-3">
              <p className="small fg-3 mb-1 d-flex align-items-center gap-1">docs.example.com <ExternalLink size={12} aria-hidden="true" /></p>
              <p className="fw-medium mb-1">Bootstrap 6 cascade layers</p>
              <p className="fg-3 small mb-0">How custom and utilities stack in alpha.2.</p>
            </div>
          </a>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <p className="small fg-3 mb-0 d-flex align-items-center gap-1">
            <Repeat2 size={14} aria-hidden="true" /> Samir Rahman reposted
          </p>
        </CardHeader>
        <CardContent>
          <div className="d-flex gap-3 mb-3">
            <Avatar><AvatarFallback>AK</AvatarFallback></Avatar>
            <div>
              <p className="mb-0 fw-medium">Amina Kariuki <Badge variant="outline" className="ms-1">Original</Badge></p>
              <p className="fg-3 small mb-0">Yesterday</p>
            </div>
          </div>
          <p className="mb-3" style={{ lineHeight: 1.55 }}>Empty states should always offer a next action. Blank screens lose people.</p>
          <Button type="button" size="sm" variant="outline">View thread</Button>
        </CardContent>
      </Card>
    </main>
  );
}
