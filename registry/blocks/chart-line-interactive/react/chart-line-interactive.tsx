import * as React from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartLineInteractive() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Line Chart - Interactive</CardTitle>
          <CardDescription>Showing total visitors for the last 3 months</CardDescription>
        </div>
        <div className="chart-tabs" role="radiogroup" aria-label="Series">
          <label className="chart-tab">
            <input type="radio" name="line-interactive-series" value="desktop" defaultChecked />
            <span className="chart-tab-label">Desktop</span>
            <span className="chart-tab-value">24,828</span>
          </label>
          <label className="chart-tab">
            <input type="radio" name="line-interactive-series" value="mobile" />
            <span className="chart-tab-label">Mobile</span>
            <span className="chart-tab-value">25,010</span>
          </label>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer style={{ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "15.625rem" } as React.CSSProperties}>
          <div className="chart-plot" role="group" aria-label="Page views per day, April to June 2024">
            <div className="chart-line chart-smooth chart-cursor" style={{ "--sb-chart-max": "600" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-series" data-chart-show="1" style={{ "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--sb-chart-from": "222", "--sb-chart-to": "97", "--sb-chart-next": "167" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "222", "--sb-chart-from": "97", "--sb-chart-to": "167", "--sb-chart-next": "242" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "97", "--sb-chart-from": "167", "--sb-chart-to": "242", "--sb-chart-next": "373" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "167", "--sb-chart-from": "242", "--sb-chart-to": "373", "--sb-chart-next": "301" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "242", "--sb-chart-from": "373", "--sb-chart-to": "301", "--sb-chart-next": "245" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "373", "--sb-chart-from": "301", "--sb-chart-to": "245", "--sb-chart-next": "409" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "301", "--sb-chart-from": "245", "--sb-chart-to": "409", "--sb-chart-next": "59" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "245", "--sb-chart-from": "409", "--sb-chart-to": "59", "--sb-chart-next": "261" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "409", "--sb-chart-from": "59", "--sb-chart-to": "261", "--sb-chart-next": "327" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "59", "--sb-chart-from": "261", "--sb-chart-to": "327", "--sb-chart-next": "292" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "261", "--sb-chart-from": "327", "--sb-chart-to": "292", "--sb-chart-next": "342" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "327", "--sb-chart-from": "292", "--sb-chart-to": "342", "--sb-chart-next": "137" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "292", "--sb-chart-from": "342", "--sb-chart-to": "137", "--sb-chart-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "342", "--sb-chart-from": "137", "--sb-chart-to": "120", "--sb-chart-next": "138" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "137", "--sb-chart-from": "120", "--sb-chart-to": "138", "--sb-chart-next": "446" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "120", "--sb-chart-from": "138", "--sb-chart-to": "446", "--sb-chart-next": "364" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "138", "--sb-chart-from": "446", "--sb-chart-to": "364", "--sb-chart-next": "243" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "446", "--sb-chart-from": "364", "--sb-chart-to": "243", "--sb-chart-next": "89" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "364", "--sb-chart-from": "243", "--sb-chart-to": "89", "--sb-chart-next": "137" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "243", "--sb-chart-from": "89", "--sb-chart-to": "137", "--sb-chart-next": "224" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "89", "--sb-chart-from": "137", "--sb-chart-to": "224", "--sb-chart-next": "138" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "137", "--sb-chart-from": "224", "--sb-chart-to": "138", "--sb-chart-next": "387" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "224", "--sb-chart-from": "138", "--sb-chart-to": "387", "--sb-chart-next": "215" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "138", "--sb-chart-from": "387", "--sb-chart-to": "215", "--sb-chart-next": "75" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "387", "--sb-chart-from": "215", "--sb-chart-to": "75", "--sb-chart-next": "383" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "215", "--sb-chart-from": "75", "--sb-chart-to": "383", "--sb-chart-next": "122" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "75", "--sb-chart-from": "383", "--sb-chart-to": "122", "--sb-chart-next": "315" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "383", "--sb-chart-from": "122", "--sb-chart-to": "315", "--sb-chart-next": "454" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "122", "--sb-chart-from": "315", "--sb-chart-to": "454", "--sb-chart-next": "165" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "315", "--sb-chart-from": "454", "--sb-chart-to": "165", "--sb-chart-next": "293" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "454", "--sb-chart-from": "165", "--sb-chart-to": "293", "--sb-chart-next": "247" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "165", "--sb-chart-from": "293", "--sb-chart-to": "247", "--sb-chart-next": "385" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "293", "--sb-chart-from": "247", "--sb-chart-to": "385", "--sb-chart-next": "481" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "247", "--sb-chart-from": "385", "--sb-chart-to": "481", "--sb-chart-next": "498" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "385", "--sb-chart-from": "481", "--sb-chart-to": "498", "--sb-chart-next": "388" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "481", "--sb-chart-from": "498", "--sb-chart-to": "388", "--sb-chart-next": "149" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "498", "--sb-chart-from": "388", "--sb-chart-to": "149", "--sb-chart-next": "227" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "388", "--sb-chart-from": "149", "--sb-chart-to": "227", "--sb-chart-next": "293" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "149", "--sb-chart-from": "227", "--sb-chart-to": "293", "--sb-chart-next": "335" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "227", "--sb-chart-from": "293", "--sb-chart-to": "335", "--sb-chart-next": "197" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "293", "--sb-chart-from": "335", "--sb-chart-to": "197", "--sb-chart-next": "197" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "335", "--sb-chart-from": "197", "--sb-chart-to": "197", "--sb-chart-next": "448" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "197", "--sb-chart-from": "197", "--sb-chart-to": "448", "--sb-chart-next": "473" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "197", "--sb-chart-from": "448", "--sb-chart-to": "473", "--sb-chart-next": "338" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "448", "--sb-chart-from": "473", "--sb-chart-to": "338", "--sb-chart-next": "499" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "473", "--sb-chart-from": "338", "--sb-chart-to": "499", "--sb-chart-next": "315" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "338", "--sb-chart-from": "499", "--sb-chart-to": "315", "--sb-chart-next": "235" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "499", "--sb-chart-from": "315", "--sb-chart-to": "235", "--sb-chart-next": "177" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "315", "--sb-chart-from": "235", "--sb-chart-to": "177", "--sb-chart-next": "82" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "235", "--sb-chart-from": "177", "--sb-chart-to": "82", "--sb-chart-next": "81" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "177", "--sb-chart-from": "82", "--sb-chart-to": "81", "--sb-chart-next": "252" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "82", "--sb-chart-from": "81", "--sb-chart-to": "252", "--sb-chart-next": "294" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "81", "--sb-chart-from": "252", "--sb-chart-to": "294", "--sb-chart-next": "201" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "252", "--sb-chart-from": "294", "--sb-chart-to": "201", "--sb-chart-next": "213" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "294", "--sb-chart-from": "201", "--sb-chart-to": "213", "--sb-chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "201", "--sb-chart-from": "213", "--sb-chart-to": "420", "--sb-chart-next": "233" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "213", "--sb-chart-from": "420", "--sb-chart-to": "233", "--sb-chart-next": "78" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "420", "--sb-chart-from": "233", "--sb-chart-to": "78", "--sb-chart-next": "340" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "233", "--sb-chart-from": "78", "--sb-chart-to": "340", "--sb-chart-next": "178" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "78", "--sb-chart-from": "340", "--sb-chart-to": "178", "--sb-chart-next": "178" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "340", "--sb-chart-from": "178", "--sb-chart-to": "178", "--sb-chart-next": "470" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "178", "--sb-chart-from": "178", "--sb-chart-to": "470", "--sb-chart-next": "103" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "178", "--sb-chart-from": "470", "--sb-chart-to": "103", "--sb-chart-next": "439" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "470", "--sb-chart-from": "103", "--sb-chart-to": "439", "--sb-chart-next": "88" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "103", "--sb-chart-from": "439", "--sb-chart-to": "88", "--sb-chart-next": "294" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "439", "--sb-chart-from": "88", "--sb-chart-to": "294", "--sb-chart-next": "323" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "88", "--sb-chart-from": "294", "--sb-chart-to": "323", "--sb-chart-next": "385" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "294", "--sb-chart-from": "323", "--sb-chart-to": "385", "--sb-chart-next": "438" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "323", "--sb-chart-from": "385", "--sb-chart-to": "438", "--sb-chart-next": "155" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "385", "--sb-chart-from": "438", "--sb-chart-to": "155", "--sb-chart-next": "92" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "438", "--sb-chart-from": "155", "--sb-chart-to": "92", "--sb-chart-next": "492" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "155", "--sb-chart-from": "92", "--sb-chart-to": "492", "--sb-chart-next": "81" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "92", "--sb-chart-from": "492", "--sb-chart-to": "81", "--sb-chart-next": "426" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "492", "--sb-chart-from": "81", "--sb-chart-to": "426", "--sb-chart-next": "307" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "81", "--sb-chart-from": "426", "--sb-chart-to": "307", "--sb-chart-next": "371" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "426", "--sb-chart-from": "307", "--sb-chart-to": "371", "--sb-chart-next": "475" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "307", "--sb-chart-from": "371", "--sb-chart-to": "475", "--sb-chart-next": "107" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "371", "--sb-chart-from": "475", "--sb-chart-to": "107", "--sb-chart-next": "341" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "475", "--sb-chart-from": "107", "--sb-chart-to": "341", "--sb-chart-next": "408" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "107", "--sb-chart-from": "341", "--sb-chart-to": "408", "--sb-chart-next": "169" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "341", "--sb-chart-from": "408", "--sb-chart-to": "169", "--sb-chart-next": "317" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "408", "--sb-chart-from": "169", "--sb-chart-to": "317", "--sb-chart-next": "480" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "169", "--sb-chart-from": "317", "--sb-chart-to": "480", "--sb-chart-next": "132" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "317", "--sb-chart-from": "480", "--sb-chart-to": "132", "--sb-chart-next": "141" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "480", "--sb-chart-from": "132", "--sb-chart-to": "141", "--sb-chart-next": "434" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "132", "--sb-chart-from": "141", "--sb-chart-to": "434", "--sb-chart-next": "448" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "141", "--sb-chart-from": "434", "--sb-chart-to": "448", "--sb-chart-next": "149" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "434", "--sb-chart-from": "448", "--sb-chart-to": "149", "--sb-chart-next": "103" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "448", "--sb-chart-from": "149", "--sb-chart-to": "103", "--sb-chart-next": "446" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "149", "--sb-chart-from": "103", "--sb-chart-to": "446" } as React.CSSProperties}></span>
              </div>
              <div className="chart-series" data-chart-show="2" style={{ "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--sb-chart-from": "150", "--sb-chart-to": "180", "--sb-chart-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "150", "--sb-chart-from": "180", "--sb-chart-to": "120", "--sb-chart-next": "260" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "180", "--sb-chart-from": "120", "--sb-chart-to": "260", "--sb-chart-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "120", "--sb-chart-from": "260", "--sb-chart-to": "290", "--sb-chart-next": "340" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "260", "--sb-chart-from": "290", "--sb-chart-to": "340", "--sb-chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "290", "--sb-chart-from": "340", "--sb-chart-to": "180", "--sb-chart-next": "320" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "340", "--sb-chart-from": "180", "--sb-chart-to": "320", "--sb-chart-next": "110" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "180", "--sb-chart-from": "320", "--sb-chart-to": "110", "--sb-chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "320", "--sb-chart-from": "110", "--sb-chart-to": "190", "--sb-chart-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "110", "--sb-chart-from": "190", "--sb-chart-to": "350", "--sb-chart-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "190", "--sb-chart-from": "350", "--sb-chart-to": "210", "--sb-chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "350", "--sb-chart-from": "210", "--sb-chart-to": "380", "--sb-chart-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "210", "--sb-chart-from": "380", "--sb-chart-to": "220", "--sb-chart-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "380", "--sb-chart-from": "220", "--sb-chart-to": "170", "--sb-chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "220", "--sb-chart-from": "170", "--sb-chart-to": "190", "--sb-chart-next": "360" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "170", "--sb-chart-from": "190", "--sb-chart-to": "360", "--sb-chart-next": "410" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "190", "--sb-chart-from": "360", "--sb-chart-to": "410", "--sb-chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "360", "--sb-chart-from": "410", "--sb-chart-to": "180", "--sb-chart-next": "150" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "410", "--sb-chart-from": "180", "--sb-chart-to": "150", "--sb-chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "180", "--sb-chart-from": "150", "--sb-chart-to": "200", "--sb-chart-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "150", "--sb-chart-from": "200", "--sb-chart-to": "170", "--sb-chart-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "200", "--sb-chart-from": "170", "--sb-chart-to": "230", "--sb-chart-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "170", "--sb-chart-from": "230", "--sb-chart-to": "290", "--sb-chart-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "230", "--sb-chart-from": "290", "--sb-chart-to": "250", "--sb-chart-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "290", "--sb-chart-from": "250", "--sb-chart-to": "130", "--sb-chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "250", "--sb-chart-from": "130", "--sb-chart-to": "420", "--sb-chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "130", "--sb-chart-from": "420", "--sb-chart-to": "180", "--sb-chart-next": "240" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "420", "--sb-chart-from": "180", "--sb-chart-to": "240", "--sb-chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "180", "--sb-chart-from": "240", "--sb-chart-to": "380", "--sb-chart-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "240", "--sb-chart-from": "380", "--sb-chart-to": "220", "--sb-chart-next": "310" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "380", "--sb-chart-from": "220", "--sb-chart-to": "310", "--sb-chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "220", "--sb-chart-from": "310", "--sb-chart-to": "190", "--sb-chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "310", "--sb-chart-from": "190", "--sb-chart-to": "420", "--sb-chart-next": "390" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "190", "--sb-chart-from": "420", "--sb-chart-to": "390", "--sb-chart-next": "520" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "420", "--sb-chart-from": "390", "--sb-chart-to": "520", "--sb-chart-next": "300" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "390", "--sb-chart-from": "520", "--sb-chart-to": "300", "--sb-chart-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "520", "--sb-chart-from": "300", "--sb-chart-to": "210", "--sb-chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "300", "--sb-chart-from": "210", "--sb-chart-to": "180", "--sb-chart-next": "330" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "210", "--sb-chart-from": "180", "--sb-chart-to": "330", "--sb-chart-next": "270" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "180", "--sb-chart-from": "330", "--sb-chart-to": "270", "--sb-chart-next": "240" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "330", "--sb-chart-from": "270", "--sb-chart-to": "240", "--sb-chart-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "270", "--sb-chart-from": "240", "--sb-chart-to": "160", "--sb-chart-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "240", "--sb-chart-from": "160", "--sb-chart-to": "490", "--sb-chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "160", "--sb-chart-from": "490", "--sb-chart-to": "380", "--sb-chart-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "490", "--sb-chart-from": "380", "--sb-chart-to": "400", "--sb-chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "380", "--sb-chart-from": "400", "--sb-chart-to": "420", "--sb-chart-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "400", "--sb-chart-from": "420", "--sb-chart-to": "350", "--sb-chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "420", "--sb-chart-from": "350", "--sb-chart-to": "180", "--sb-chart-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "350", "--sb-chart-from": "180", "--sb-chart-to": "230", "--sb-chart-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "180", "--sb-chart-from": "230", "--sb-chart-to": "140", "--sb-chart-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "230", "--sb-chart-from": "140", "--sb-chart-to": "120", "--sb-chart-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "140", "--sb-chart-from": "120", "--sb-chart-to": "290", "--sb-chart-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "120", "--sb-chart-from": "290", "--sb-chart-to": "220", "--sb-chart-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "290", "--sb-chart-from": "220", "--sb-chart-to": "250", "--sb-chart-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "220", "--sb-chart-from": "250", "--sb-chart-to": "170", "--sb-chart-next": "460" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "250", "--sb-chart-from": "170", "--sb-chart-to": "460", "--sb-chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "170", "--sb-chart-from": "460", "--sb-chart-to": "190", "--sb-chart-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "460", "--sb-chart-from": "190", "--sb-chart-to": "130", "--sb-chart-next": "280" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "190", "--sb-chart-from": "130", "--sb-chart-to": "280", "--sb-chart-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "130", "--sb-chart-from": "280", "--sb-chart-to": "230", "--sb-chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "280", "--sb-chart-from": "230", "--sb-chart-to": "200", "--sb-chart-next": "410" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "230", "--sb-chart-from": "200", "--sb-chart-to": "410", "--sb-chart-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "200", "--sb-chart-from": "410", "--sb-chart-to": "160", "--sb-chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "410", "--sb-chart-from": "160", "--sb-chart-to": "380", "--sb-chart-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "160", "--sb-chart-from": "380", "--sb-chart-to": "140", "--sb-chart-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "380", "--sb-chart-from": "140", "--sb-chart-to": "250", "--sb-chart-next": "370" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "140", "--sb-chart-from": "250", "--sb-chart-to": "370", "--sb-chart-next": "320" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "250", "--sb-chart-from": "370", "--sb-chart-to": "320", "--sb-chart-next": "480" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "370", "--sb-chart-from": "320", "--sb-chart-to": "480", "--sb-chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "320", "--sb-chart-from": "480", "--sb-chart-to": "200", "--sb-chart-next": "150" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "480", "--sb-chart-from": "200", "--sb-chart-to": "150", "--sb-chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "200", "--sb-chart-from": "150", "--sb-chart-to": "420", "--sb-chart-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "150", "--sb-chart-from": "420", "--sb-chart-to": "130", "--sb-chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "420", "--sb-chart-from": "130", "--sb-chart-to": "380", "--sb-chart-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "130", "--sb-chart-from": "380", "--sb-chart-to": "350", "--sb-chart-next": "310" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "380", "--sb-chart-from": "350", "--sb-chart-to": "310", "--sb-chart-next": "520" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "350", "--sb-chart-from": "310", "--sb-chart-to": "520", "--sb-chart-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "310", "--sb-chart-from": "520", "--sb-chart-to": "170", "--sb-chart-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "520", "--sb-chart-from": "170", "--sb-chart-to": "290", "--sb-chart-next": "450" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "170", "--sb-chart-from": "290", "--sb-chart-to": "450", "--sb-chart-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "290", "--sb-chart-from": "450", "--sb-chart-to": "210", "--sb-chart-next": "270" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "450", "--sb-chart-from": "210", "--sb-chart-to": "270", "--sb-chart-next": "530" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "210", "--sb-chart-from": "270", "--sb-chart-to": "530", "--sb-chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "270", "--sb-chart-from": "530", "--sb-chart-to": "180", "--sb-chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "530", "--sb-chart-from": "180", "--sb-chart-to": "190", "--sb-chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "180", "--sb-chart-from": "190", "--sb-chart-to": "380", "--sb-chart-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "190", "--sb-chart-from": "380", "--sb-chart-to": "490", "--sb-chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "380", "--sb-chart-from": "490", "--sb-chart-to": "200", "--sb-chart-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "490", "--sb-chart-from": "200", "--sb-chart-to": "160", "--sb-chart-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "200", "--sb-chart-from": "160", "--sb-chart-to": "400" } as React.CSSProperties}></span>
              </div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "222", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "150", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 1</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">222</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "97", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">97</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "167", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "120", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">167</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "242", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "260", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">242</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">260</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "373", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">373</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "301", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "340", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">301</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "245", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">245</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "409", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "320", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">409</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "59", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "110", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 9</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">59</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">110</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "261", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">261</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "327", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "350", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">327</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "292", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "210", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">292</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "342", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">342</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "137", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "220", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "120", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "170", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "138", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "446", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "360", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 17</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">360</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "364", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "410", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">364</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "243", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">243</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "89", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "150", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">89</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "137", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "224", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "170", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">224</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "138", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "230", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "387", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">387</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "215", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "250", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 25</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">215</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "75", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "130", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">75</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "383", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">383</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "122", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">122</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "315", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "240", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "454", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">454</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "165", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "220", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">165</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "293", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "310", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "247", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 3</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">247</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "385", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "481", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "390", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">481</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">390</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "498", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "520", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">498</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "388", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "300", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">388</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">300</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "149", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "210", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "227", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">227</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "293", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "330", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">330</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "335", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "270", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 11</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">335</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "197", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "240", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "197", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "160", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "448", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "490", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "473", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">473</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "338", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "400", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">338</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "499", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">499</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "315", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "350", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "235", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 19</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">235</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "177", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "230", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">177</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "82", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "140", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">82</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "81", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "120", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "252", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">252</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "294", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "220", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "201", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "250", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">201</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "213", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "170", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">213</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "460", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 27</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">460</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "233", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">233</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "78", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "130", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">78</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "340", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "280", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">280</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "178", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "230", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 31, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "178", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "470", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "410", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">470</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "103", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "160", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "439", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 4</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">439</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "88", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "140", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">88</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "294", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "250", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "323", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "370", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">323</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">370</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "385", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "320", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "438", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "480", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">438</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "155", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">155</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "92", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "150", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">92</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "492", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 12</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">492</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "81", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "130", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "426", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">426</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "307", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "350", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">307</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "371", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "310", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">371</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "475", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "520", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">475</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "107", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "170", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">107</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "341", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">341</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "408", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "450", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 20</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">408</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">450</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "169", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "210", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">169</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "317", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "270", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">317</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "480", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "530", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">530</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "132", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">132</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "141", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">141</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "434", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">434</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "448", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "490", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "149", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 28</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "103", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "160", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--sb-chart-value": "446", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--sb-chart-value": "400", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
              </div>
            </div>
          </div>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
