import { TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

import styles from "./section-cards.module.css";

export function SectionCards() {
  return (
    <div className={`px-5 lg:px-7 ${styles.cards}`}>
      <Card className={styles.card}>
        <CardHeader>
          <CardDescription>Total Revenue</CardDescription>
          <CardTitle className={styles.value}>$1,250.00</CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              +12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-column align-items-start gap-2 fs-sm">
          <div className="d-flex gap-3 fw-medium">
            Trending up this month <TrendingUp size={16} />
          </div>
          <div className="fg-3">Visitors for the last 6 months</div>
        </CardFooter>
      </Card>
      <Card className={styles.card}>
        <CardHeader>
          <CardDescription>New Customers</CardDescription>
          <CardTitle className={styles.value}>1,234</CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingDown />
              -20%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-column align-items-start gap-2 fs-sm">
          <div className="d-flex gap-3 fw-medium">
            Down 20% this period <TrendingDown size={16} />
          </div>
          <div className="fg-3">Acquisition needs attention</div>
        </CardFooter>
      </Card>
      <Card className={styles.card}>
        <CardHeader>
          <CardDescription>Active Accounts</CardDescription>
          <CardTitle className={styles.value}>45,678</CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              +12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-column align-items-start gap-2 fs-sm">
          <div className="d-flex gap-3 fw-medium">
            Strong user retention <TrendingUp size={16} />
          </div>
          <div className="fg-3">Engagement exceed targets</div>
        </CardFooter>
      </Card>
      <Card className={styles.card}>
        <CardHeader>
          <CardDescription>Growth Rate</CardDescription>
          <CardTitle className={styles.value}>4.5%</CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUp />
              +4.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-column align-items-start gap-2 fs-sm">
          <div className="d-flex gap-3 fw-medium">
            Steady performance increase <TrendingUp size={16} />
          </div>
          <div className="fg-3">Meets growth projections</div>
        </CardFooter>
      </Card>
    </div>
  );
}
