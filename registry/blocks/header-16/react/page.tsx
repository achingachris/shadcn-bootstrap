import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import styles from "./page.module.css";

export default function Page() {
  return (
    <div className="d-flex min-vh-100 flex-column">
      <header className={`${styles.banner} border-bottom`}>
        <div className="d-flex flex-column align-items-start gap-3 px-7 py-7" style={{ maxWidth: "44rem" }}>
          <Badge variant="outline">Spring release</Badge>
          <h1 className="h2 mb-0">The spring release is ready</h1>
          <p className="fg-3 mb-0">
            A banner is shorter than a hero. It announces the page, then gets out of the way so the catalog can start.
          </p>
          <div className="d-flex flex-wrap gap-2">
            <Button className="gap-2" asChild>
              <a href="#">
                See what changed
                <ArrowRight />
              </a>
            </Button>
            <Button variant="outline">Remind me later</Button>
          </div>
        </div>
      </header>
      <main className="d-flex flex-column gap-3 p-7">
        <h2 className="h4 mb-0">Catalog</h2>
        <p className="fg-3 mb-0" style={{ maxWidth: "36rem" }}>
          The rest of the page is the thing the banner was introducing.
        </p>
        <div className="bg-1 rounded-7" style={{ minHeight: "14rem" }} />
      </main>
    </div>
  );
}
