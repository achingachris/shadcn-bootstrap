import { ArrowRight } from "lucide-react";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const title = {
  fontSize: "clamp(2.5rem, 6vw, 4rem)",
  letterSpacing: "-0.04em",
  lineHeight: 1.05,
  fontWeight: 600,
};

export default function Page() {
  return (
    <section className="d-flex min-vh-100 flex-column align-items-center justify-content-center gap-4 px-7 py-11 text-center">
      <Badge variant="outline">Now in public beta</Badge>
      <h1 className="mb-0" style={title}>
        Ship the quiet version of your product
      </h1>
      <p className="fg-3 mb-0" style={{ maxWidth: "34rem", fontSize: "1.125rem", lineHeight: 1.6 }}>
        One claim in the middle of the page, two actions, and a short line of proof under them.
      </p>
      <div className="d-flex flex-wrap justify-content-center gap-2">
        <Button size="lg" className="gap-2" asChild>
          <a href="#">
            Get started
            <ArrowRight />
          </a>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <a href="#">Read the docs</a>
        </Button>
      </div>
      <div className="d-flex align-items-center gap-3 mt-2">
        <AvatarGroup>
          <Avatar size="sm">
            <AvatarFallback>AO</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>JK</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>ML</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+12</AvatarGroupCount>
        </AvatarGroup>
        <p className="fg-3 small mb-0">Joined this week by 18 teams</p>
      </div>
    </section>
  );
}
