"use client";

import { useState } from "react";
import { MapPin, Play, Quote } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

type EmbedKind = "video" | "map" | "post";

const embeds: {
  id: EmbedKind;
  title: string;
  blurb: string;
  cta: string;
  icon: typeof Play;
}[] = [
  {
    id: "video",
    title: "Conference talk",
    blurb: "Loads a third-party player only after you ask. Saves data and avoids tracking until then.",
    cta: "Load video",
    icon: Play,
  },
  {
    id: "map",
    title: "Studio location",
    blurb: "The map tile set stays unloaded until you need directions.",
    cta: "Load map",
    icon: MapPin,
  },
  {
    id: "post",
    title: "Linked post",
    blurb: "Social embeds pull scripts. A static preview keeps the page quiet until you opt in.",
    cta: "Load post",
    icon: Quote,
  },
];

export default function Page() {
  const [loaded, setLoaded] = useState<Record<EmbedKind, boolean>>({
    video: false,
    map: false,
    post: false,
  });

  return (
    <section className="px-7 py-11">
      <div className="mx-auto d-flex flex-column gap-5" style={{ maxWidth: "64rem" }}>
        <header style={{ maxWidth: "40rem" }}>
          <Badge variant="outline" className="mb-2">
            Privacy
          </Badge>
          <h1 className="h2 mb-2" style={{ letterSpacing: "-0.03em" }}>
            Embeds on click
          </h1>
          <p className="fg-3 mb-0">
            Video, map, and post previews stay local until the reader chooses to load the remote frame.
          </p>
        </header>

        <Row gutter={4}>
          {embeds.map((embed) => {
            const Icon = embed.icon;
            const isLoaded = loaded[embed.id];
            return (
              <Col key={embed.id} span={12} lg={4}>
                <article className="d-flex flex-column gap-3 h-100">
                  <h2 className="h5 mb-0">{embed.title}</h2>
                  <div className={styles.embed}>
                    {isLoaded ? (
                      <div className={styles.loaded} role="status">
                        <div>
                          <Icon className="mb-2" aria-hidden="true" />
                          <p className="mb-0">
                            {embed.title} would render here. This demo keeps the network quiet.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <Image fluid src="/placeholder.svg" alt="" />
                        <div className={styles.curtain}>
                          <p>{embed.blurb}</p>
                          <Button
                            type="button"
                            onClick={() => setLoaded((current) => ({ ...current, [embed.id]: true }))}
                          >
                            <Icon size={16} aria-hidden="true" />
                            {embed.cta}
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              </Col>
            );
          })}
        </Row>
      </div>
    </section>
  );
}
