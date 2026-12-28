import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Col, Row } from "@/components/ui/grid";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Image } from "@/components/ui/image";

import styles from "./page.module.css";

const posts = [
  "Shipped the forum thread list with tag filters.",
  "Notes from the EU region selector smoke test.",
  "Cover variants narrowed to the monochrome lockup.",
];

const about = [
  ["Role", "Product design"],
  ["Location", "Nairobi"],
  ["Joined", "March 2024"],
];

export default function Page() {
  return (
    <main className="p-4 md:p-7 mx-auto" style={{ maxWidth: "48rem" }}>
      <section className="border overflow-hidden" style={{ borderRadius: "var(--radius)" }}>
        <div className={styles.cover} aria-hidden="true" />
        <div className="px-4 pb-4">
          <div className={`d-flex flex-wrap align-items-end justify-content-between gap-3 ${styles.avatarWrap}`}>
            <Avatar style={{ width: "5rem", height: "5rem", border: "3px solid var(--background)" }}>
              <AvatarFallback style={{ fontSize: "1.5rem" }}>EV</AvatarFallback>
            </Avatar>
            <div className="d-flex gap-2">
              <Button type="button" variant="outline" size="sm">Message</Button>
              <Button type="button" size="sm">Follow</Button>
            </div>
          </div>
          <h1 className="h3 mt-3 mb-1" style={{ letterSpacing: "-0.03em" }}>Elena Voss</h1>
          <p className="fg-3 mb-3">@elena · Designs the quiet parts</p>
          <Row className="g-3 text-center">
            <Col span={4}><p className="h5 mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>128</p><p className="fg-3 small mb-0">Posts</p></Col>
            <Col span={4}><p className="h5 mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>2.4k</p><p className="fg-3 small mb-0">Followers</p></Col>
            <Col span={4}><p className="h5 mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>310</p><p className="fg-3 small mb-0">Following</p></Col>
          </Row>
        </div>
        <Separator />
        <div className="p-4">
          <Tabs defaultValue="posts">
            <TabsList aria-label="Profile">
              <TabsTrigger value="posts">Posts</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="media">Media</TabsTrigger>
            </TabsList>
            <TabsContent value="posts" className="mt-3">
              <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                {posts.map((p) => (
                  <li key={p} className="border-top pt-3">{p}</li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="about" className="mt-3">
              <dl className="mb-0">
                {about.map(([k, v]) => (
                  <div key={k} className="d-flex justify-content-between gap-3 border-top py-2">
                    <dt className="fg-3 mb-0">{k}</dt>
                    <dd className="mb-0 fw-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </TabsContent>
            <TabsContent value="media" className="mt-3">
              <Row className="g-2">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <Col key={n} span={4}>
                    <Image fluid src="/placeholder.svg" alt="" className="w-100 border" style={{ aspectRatio: "1", objectFit: "cover", borderRadius: "var(--radius)" }} />
                  </Col>
                ))}
              </Row>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  );
}
