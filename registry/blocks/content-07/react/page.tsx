import { Download, FileArchive, FileText, Image as ImageIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const resources = [
  {
    name: "Brand guidelines",
    type: "PDF",
    size: "2.4 MB",
    version: "v3.1",
    updated: "May 2026",
    icon: FileText,
  },
  {
    name: "Logo pack",
    type: "ZIP",
    size: "8.1 MB",
    version: "v2.0",
    updated: "April 2026",
    icon: FileArchive,
  },
  {
    name: "Social templates",
    type: "PNG",
    size: "12 MB",
    version: "v1.4",
    updated: "March 2026",
    icon: ImageIcon,
  },
  {
    name: "Press fact sheet",
    type: "PDF",
    size: "640 KB",
    version: "v1.0",
    updated: "February 2026",
    icon: FileText,
  },
];

export default function Page() {
  return (
    <section className="px-7 py-11">
      <div className="mx-auto d-flex flex-column gap-5" style={{ maxWidth: "44rem" }}>
        <header>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.03em" }}>
            Downloads
          </h1>
          <p className="fg-3 mb-0">
            Each row shows the format, size, and version so you know what you are fetching before you click.
          </p>
        </header>

        <ul className="list-unstyled d-flex flex-column mb-0">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <li key={resource.name}>
                <div className="d-flex flex-column sm:flex-row sm:align-items-center justify-content-between gap-3 py-4">
                  <div className="d-flex align-items-start gap-3 min-w-0">
                    <span
                      className="d-inline-flex align-items-center justify-content-center border flex-shrink-0"
                      style={{ width: "2.5rem", height: "2.5rem" }}
                      aria-hidden="true"
                    >
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="mb-1 fw-semibold">{resource.name}</p>
                      <div className="d-flex flex-wrap align-items-center gap-2 small fg-3">
                        <Badge variant="outline">{resource.type}</Badge>
                        <span>{resource.size}</span>
                        <span aria-hidden="true">·</span>
                        <span>{resource.version}</span>
                        <span aria-hidden="true">·</span>
                        <span>Updated {resource.updated}</span>
                      </div>
                    </div>
                  </div>
                  <Button type="button" variant="outline" className="align-self-start sm:align-self-center">
                    <Download size={16} aria-hidden="true" />
                    Download
                  </Button>
                </div>
                {index < resources.length - 1 ? <Separator /> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
