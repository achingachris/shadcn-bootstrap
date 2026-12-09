"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Col, Row } from "@/components/ui/grid";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function Page() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="min-vh-100 px-7 py-9">
      <div className="mx-auto" style={{ maxWidth: "56rem" }}>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-6">
          <div>
            <p className="fg-3 small mb-2">Reports · Loading</p>
            <h1 className="h3 mb-0" style={{ letterSpacing: "-0.03em" }}>
              Weekly snapshot
            </h1>
          </div>
          <Button variant="outline" onClick={() => setLoading((value) => !value)}>
            {loading ? "Show content" : "Show skeletons"}
          </Button>
        </div>

        <Row gutter={4} className="mb-5">
          <Col span={12} md={4}>
            <Card>
              <CardHeader>
                {loading ? <Skeleton className="rounded-2" style={{ height: "1.25rem", width: "60%" }} /> : <CardTitle>Revenue</CardTitle>}
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="d-flex flex-column gap-3">
                    <Skeleton className="rounded-2" style={{ height: "2rem", width: "40%" }} />
                    <Skeleton className="rounded-2" style={{ height: "0.75rem", width: "80%" }} />
                  </div>
                ) : (
                  <>
                    <p className="h3 mb-1" style={{ letterSpacing: "-0.03em" }}>
                      $48.2k
                    </p>
                    <p className="fg-3 small mb-0">+12% vs last week</p>
                  </>
                )}
              </CardContent>
            </Card>
          </Col>
          <Col span={12} md={8}>
            <div className="border rounded-3 p-4 h-100">
              <p className="small fw-medium mb-3">Mentions</p>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                {(loading ? [1, 2, 3] : ["Amina closed Acme", "Samir flagged timezone bug", "Leila shipped onboarding"]).map(
                  (item) => (
                    <li key={String(item)} className="d-flex align-items-center gap-3">
                      {loading ? (
                        <>
                          <Skeleton className="rounded-circle flex-shrink-0" style={{ width: "2rem", height: "2rem" }} />
                          <Skeleton className="rounded-2 flex-grow-1" style={{ height: "0.85rem" }} />
                        </>
                      ) : (
                        <p className="mb-0 small">{item as string}</p>
                      )}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </Col>
        </Row>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead className="text-end">MRR</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(loading
              ? [
                  ["s1", "s2", "s3"],
                  ["s4", "s5", "s6"],
                  ["s7", "s8", "s9"],
                ]
              : [
                  ["Harbor", "Team", "$420"],
                  ["Berg Studio", "Starter", "$49"],
                  ["Northwind", "Team", "$420"],
                ]
            ).map((row, index) => (
              <TableRow key={index}>
                {row.map((cell, cellIndex) => (
                  <TableCell key={cellIndex} className={cellIndex === 2 ? "text-end" : undefined}>
                    {loading ? <Skeleton className="rounded-2 d-inline-block" style={{ height: "0.85rem", width: "70%" }} /> : cell}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
