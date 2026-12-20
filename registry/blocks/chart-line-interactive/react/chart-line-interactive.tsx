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
            <div className="chart-line chart-smooth chart-cursor" style={{ "--chart-max": "600" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-series" data-chart-show="1" style={{ "--chart-color": "var(--chart-1)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--chart-from": "222", "--chart-to": "97", "--chart-next": "167" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "222", "--chart-from": "97", "--chart-to": "167", "--chart-next": "242" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "97", "--chart-from": "167", "--chart-to": "242", "--chart-next": "373" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "167", "--chart-from": "242", "--chart-to": "373", "--chart-next": "301" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "242", "--chart-from": "373", "--chart-to": "301", "--chart-next": "245" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "373", "--chart-from": "301", "--chart-to": "245", "--chart-next": "409" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "301", "--chart-from": "245", "--chart-to": "409", "--chart-next": "59" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "245", "--chart-from": "409", "--chart-to": "59", "--chart-next": "261" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "409", "--chart-from": "59", "--chart-to": "261", "--chart-next": "327" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "59", "--chart-from": "261", "--chart-to": "327", "--chart-next": "292" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "261", "--chart-from": "327", "--chart-to": "292", "--chart-next": "342" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "327", "--chart-from": "292", "--chart-to": "342", "--chart-next": "137" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "292", "--chart-from": "342", "--chart-to": "137", "--chart-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "342", "--chart-from": "137", "--chart-to": "120", "--chart-next": "138" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "137", "--chart-from": "120", "--chart-to": "138", "--chart-next": "446" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "120", "--chart-from": "138", "--chart-to": "446", "--chart-next": "364" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "138", "--chart-from": "446", "--chart-to": "364", "--chart-next": "243" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "446", "--chart-from": "364", "--chart-to": "243", "--chart-next": "89" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "364", "--chart-from": "243", "--chart-to": "89", "--chart-next": "137" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "243", "--chart-from": "89", "--chart-to": "137", "--chart-next": "224" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "89", "--chart-from": "137", "--chart-to": "224", "--chart-next": "138" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "137", "--chart-from": "224", "--chart-to": "138", "--chart-next": "387" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "224", "--chart-from": "138", "--chart-to": "387", "--chart-next": "215" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "138", "--chart-from": "387", "--chart-to": "215", "--chart-next": "75" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "387", "--chart-from": "215", "--chart-to": "75", "--chart-next": "383" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "215", "--chart-from": "75", "--chart-to": "383", "--chart-next": "122" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "75", "--chart-from": "383", "--chart-to": "122", "--chart-next": "315" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "383", "--chart-from": "122", "--chart-to": "315", "--chart-next": "454" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "122", "--chart-from": "315", "--chart-to": "454", "--chart-next": "165" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "315", "--chart-from": "454", "--chart-to": "165", "--chart-next": "293" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "454", "--chart-from": "165", "--chart-to": "293", "--chart-next": "247" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "165", "--chart-from": "293", "--chart-to": "247", "--chart-next": "385" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "293", "--chart-from": "247", "--chart-to": "385", "--chart-next": "481" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "247", "--chart-from": "385", "--chart-to": "481", "--chart-next": "498" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "385", "--chart-from": "481", "--chart-to": "498", "--chart-next": "388" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "481", "--chart-from": "498", "--chart-to": "388", "--chart-next": "149" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "498", "--chart-from": "388", "--chart-to": "149", "--chart-next": "227" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "388", "--chart-from": "149", "--chart-to": "227", "--chart-next": "293" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "149", "--chart-from": "227", "--chart-to": "293", "--chart-next": "335" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "227", "--chart-from": "293", "--chart-to": "335", "--chart-next": "197" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "293", "--chart-from": "335", "--chart-to": "197", "--chart-next": "197" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "335", "--chart-from": "197", "--chart-to": "197", "--chart-next": "448" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "197", "--chart-from": "197", "--chart-to": "448", "--chart-next": "473" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "197", "--chart-from": "448", "--chart-to": "473", "--chart-next": "338" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "448", "--chart-from": "473", "--chart-to": "338", "--chart-next": "499" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "473", "--chart-from": "338", "--chart-to": "499", "--chart-next": "315" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "338", "--chart-from": "499", "--chart-to": "315", "--chart-next": "235" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "499", "--chart-from": "315", "--chart-to": "235", "--chart-next": "177" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "315", "--chart-from": "235", "--chart-to": "177", "--chart-next": "82" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "235", "--chart-from": "177", "--chart-to": "82", "--chart-next": "81" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "177", "--chart-from": "82", "--chart-to": "81", "--chart-next": "252" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "82", "--chart-from": "81", "--chart-to": "252", "--chart-next": "294" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "81", "--chart-from": "252", "--chart-to": "294", "--chart-next": "201" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "252", "--chart-from": "294", "--chart-to": "201", "--chart-next": "213" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "294", "--chart-from": "201", "--chart-to": "213", "--chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "201", "--chart-from": "213", "--chart-to": "420", "--chart-next": "233" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "213", "--chart-from": "420", "--chart-to": "233", "--chart-next": "78" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "420", "--chart-from": "233", "--chart-to": "78", "--chart-next": "340" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "233", "--chart-from": "78", "--chart-to": "340", "--chart-next": "178" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "78", "--chart-from": "340", "--chart-to": "178", "--chart-next": "178" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "340", "--chart-from": "178", "--chart-to": "178", "--chart-next": "470" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "178", "--chart-from": "178", "--chart-to": "470", "--chart-next": "103" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "178", "--chart-from": "470", "--chart-to": "103", "--chart-next": "439" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "470", "--chart-from": "103", "--chart-to": "439", "--chart-next": "88" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "103", "--chart-from": "439", "--chart-to": "88", "--chart-next": "294" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "439", "--chart-from": "88", "--chart-to": "294", "--chart-next": "323" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "88", "--chart-from": "294", "--chart-to": "323", "--chart-next": "385" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "294", "--chart-from": "323", "--chart-to": "385", "--chart-next": "438" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "323", "--chart-from": "385", "--chart-to": "438", "--chart-next": "155" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "385", "--chart-from": "438", "--chart-to": "155", "--chart-next": "92" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "438", "--chart-from": "155", "--chart-to": "92", "--chart-next": "492" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "155", "--chart-from": "92", "--chart-to": "492", "--chart-next": "81" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "92", "--chart-from": "492", "--chart-to": "81", "--chart-next": "426" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "492", "--chart-from": "81", "--chart-to": "426", "--chart-next": "307" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "81", "--chart-from": "426", "--chart-to": "307", "--chart-next": "371" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "426", "--chart-from": "307", "--chart-to": "371", "--chart-next": "475" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "307", "--chart-from": "371", "--chart-to": "475", "--chart-next": "107" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "371", "--chart-from": "475", "--chart-to": "107", "--chart-next": "341" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "475", "--chart-from": "107", "--chart-to": "341", "--chart-next": "408" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "107", "--chart-from": "341", "--chart-to": "408", "--chart-next": "169" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "341", "--chart-from": "408", "--chart-to": "169", "--chart-next": "317" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "408", "--chart-from": "169", "--chart-to": "317", "--chart-next": "480" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "169", "--chart-from": "317", "--chart-to": "480", "--chart-next": "132" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "317", "--chart-from": "480", "--chart-to": "132", "--chart-next": "141" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "480", "--chart-from": "132", "--chart-to": "141", "--chart-next": "434" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "132", "--chart-from": "141", "--chart-to": "434", "--chart-next": "448" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "141", "--chart-from": "434", "--chart-to": "448", "--chart-next": "149" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "434", "--chart-from": "448", "--chart-to": "149", "--chart-next": "103" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "448", "--chart-from": "149", "--chart-to": "103", "--chart-next": "446" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "149", "--chart-from": "103", "--chart-to": "446" } as React.CSSProperties}></span>
              </div>
              <div className="chart-series" data-chart-show="2" style={{ "--chart-color": "var(--chart-2)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--chart-from": "150", "--chart-to": "180", "--chart-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "150", "--chart-from": "180", "--chart-to": "120", "--chart-next": "260" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "180", "--chart-from": "120", "--chart-to": "260", "--chart-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "120", "--chart-from": "260", "--chart-to": "290", "--chart-next": "340" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "260", "--chart-from": "290", "--chart-to": "340", "--chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "290", "--chart-from": "340", "--chart-to": "180", "--chart-next": "320" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "340", "--chart-from": "180", "--chart-to": "320", "--chart-next": "110" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "180", "--chart-from": "320", "--chart-to": "110", "--chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "320", "--chart-from": "110", "--chart-to": "190", "--chart-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "110", "--chart-from": "190", "--chart-to": "350", "--chart-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "190", "--chart-from": "350", "--chart-to": "210", "--chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "350", "--chart-from": "210", "--chart-to": "380", "--chart-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "210", "--chart-from": "380", "--chart-to": "220", "--chart-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "380", "--chart-from": "220", "--chart-to": "170", "--chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "220", "--chart-from": "170", "--chart-to": "190", "--chart-next": "360" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "170", "--chart-from": "190", "--chart-to": "360", "--chart-next": "410" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "190", "--chart-from": "360", "--chart-to": "410", "--chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "360", "--chart-from": "410", "--chart-to": "180", "--chart-next": "150" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "410", "--chart-from": "180", "--chart-to": "150", "--chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "180", "--chart-from": "150", "--chart-to": "200", "--chart-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "150", "--chart-from": "200", "--chart-to": "170", "--chart-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "200", "--chart-from": "170", "--chart-to": "230", "--chart-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "170", "--chart-from": "230", "--chart-to": "290", "--chart-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "230", "--chart-from": "290", "--chart-to": "250", "--chart-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "290", "--chart-from": "250", "--chart-to": "130", "--chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "250", "--chart-from": "130", "--chart-to": "420", "--chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "130", "--chart-from": "420", "--chart-to": "180", "--chart-next": "240" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "420", "--chart-from": "180", "--chart-to": "240", "--chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "180", "--chart-from": "240", "--chart-to": "380", "--chart-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "240", "--chart-from": "380", "--chart-to": "220", "--chart-next": "310" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "380", "--chart-from": "220", "--chart-to": "310", "--chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "220", "--chart-from": "310", "--chart-to": "190", "--chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "310", "--chart-from": "190", "--chart-to": "420", "--chart-next": "390" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "190", "--chart-from": "420", "--chart-to": "390", "--chart-next": "520" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "420", "--chart-from": "390", "--chart-to": "520", "--chart-next": "300" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "390", "--chart-from": "520", "--chart-to": "300", "--chart-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "520", "--chart-from": "300", "--chart-to": "210", "--chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "300", "--chart-from": "210", "--chart-to": "180", "--chart-next": "330" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "210", "--chart-from": "180", "--chart-to": "330", "--chart-next": "270" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "180", "--chart-from": "330", "--chart-to": "270", "--chart-next": "240" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "330", "--chart-from": "270", "--chart-to": "240", "--chart-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "270", "--chart-from": "240", "--chart-to": "160", "--chart-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "240", "--chart-from": "160", "--chart-to": "490", "--chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "160", "--chart-from": "490", "--chart-to": "380", "--chart-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "490", "--chart-from": "380", "--chart-to": "400", "--chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "380", "--chart-from": "400", "--chart-to": "420", "--chart-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "400", "--chart-from": "420", "--chart-to": "350", "--chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "420", "--chart-from": "350", "--chart-to": "180", "--chart-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "350", "--chart-from": "180", "--chart-to": "230", "--chart-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "180", "--chart-from": "230", "--chart-to": "140", "--chart-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "230", "--chart-from": "140", "--chart-to": "120", "--chart-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "140", "--chart-from": "120", "--chart-to": "290", "--chart-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "120", "--chart-from": "290", "--chart-to": "220", "--chart-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "290", "--chart-from": "220", "--chart-to": "250", "--chart-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "220", "--chart-from": "250", "--chart-to": "170", "--chart-next": "460" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "250", "--chart-from": "170", "--chart-to": "460", "--chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "170", "--chart-from": "460", "--chart-to": "190", "--chart-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "460", "--chart-from": "190", "--chart-to": "130", "--chart-next": "280" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "190", "--chart-from": "130", "--chart-to": "280", "--chart-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "130", "--chart-from": "280", "--chart-to": "230", "--chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "280", "--chart-from": "230", "--chart-to": "200", "--chart-next": "410" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "230", "--chart-from": "200", "--chart-to": "410", "--chart-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "200", "--chart-from": "410", "--chart-to": "160", "--chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "410", "--chart-from": "160", "--chart-to": "380", "--chart-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "160", "--chart-from": "380", "--chart-to": "140", "--chart-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "380", "--chart-from": "140", "--chart-to": "250", "--chart-next": "370" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "140", "--chart-from": "250", "--chart-to": "370", "--chart-next": "320" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "250", "--chart-from": "370", "--chart-to": "320", "--chart-next": "480" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "370", "--chart-from": "320", "--chart-to": "480", "--chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "320", "--chart-from": "480", "--chart-to": "200", "--chart-next": "150" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "480", "--chart-from": "200", "--chart-to": "150", "--chart-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "200", "--chart-from": "150", "--chart-to": "420", "--chart-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "150", "--chart-from": "420", "--chart-to": "130", "--chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "420", "--chart-from": "130", "--chart-to": "380", "--chart-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "130", "--chart-from": "380", "--chart-to": "350", "--chart-next": "310" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "380", "--chart-from": "350", "--chart-to": "310", "--chart-next": "520" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "350", "--chart-from": "310", "--chart-to": "520", "--chart-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "310", "--chart-from": "520", "--chart-to": "170", "--chart-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "520", "--chart-from": "170", "--chart-to": "290", "--chart-next": "450" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "170", "--chart-from": "290", "--chart-to": "450", "--chart-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "290", "--chart-from": "450", "--chart-to": "210", "--chart-next": "270" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "450", "--chart-from": "210", "--chart-to": "270", "--chart-next": "530" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "210", "--chart-from": "270", "--chart-to": "530", "--chart-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "270", "--chart-from": "530", "--chart-to": "180", "--chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "530", "--chart-from": "180", "--chart-to": "190", "--chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "180", "--chart-from": "190", "--chart-to": "380", "--chart-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "190", "--chart-from": "380", "--chart-to": "490", "--chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "380", "--chart-from": "490", "--chart-to": "200", "--chart-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "490", "--chart-from": "200", "--chart-to": "160", "--chart-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "200", "--chart-from": "160", "--chart-to": "400" } as React.CSSProperties}></span>
              </div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "222", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "150", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 1</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">222</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "97", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">97</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "167", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "120", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">167</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "242", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "260", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">242</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">260</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "373", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "290", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">373</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "301", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "340", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">301</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "245", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">245</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "409", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "320", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">409</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "59", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "110", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 9</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">59</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">110</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "261", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">261</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "327", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "350", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">327</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "292", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "210", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">292</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "342", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">342</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "137", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "220", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "120", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "170", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "138", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "446", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "360", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 17</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">360</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "364", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "410", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">364</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "243", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">243</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "89", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "150", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">89</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "137", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "224", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "170", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">224</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "138", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "230", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "387", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "290", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">387</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "215", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "250", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Apr 25</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">215</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "75", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "130", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">75</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "383", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">383</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "122", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">122</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "315", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "240", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "454", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Apr 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">454</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "165", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "220", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">165</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "293", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "310", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "247", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 3</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">247</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "385", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "481", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "390", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">481</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">390</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "498", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "520", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">498</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "388", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "300", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">388</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">300</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "149", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "210", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "227", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">227</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "293", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "330", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">330</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "335", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "270", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 11</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">335</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "197", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "240", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "197", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "160", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "448", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "490", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "473", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">473</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "338", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "400", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">338</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "499", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">499</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "315", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "350", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "235", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 19</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">235</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "177", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "230", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">177</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "82", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "140", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">82</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "81", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "120", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "252", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "290", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">252</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "294", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "220", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "201", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "250", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">201</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "213", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "170", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">213</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "420", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "460", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">May 27</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">460</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "233", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">233</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "78", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "130", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">78</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "340", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "280", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">280</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "178", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "230", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">May 31, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "178", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 1, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "470", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "410", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 2, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">470</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "103", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "160", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 3, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "439", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 4</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 4, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">439</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "88", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "140", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 5, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">88</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "294", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "250", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 6, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "323", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "370", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 7, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">323</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">370</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "385", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "320", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 8, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "438", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "480", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 9, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">438</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "155", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 10, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">155</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "92", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "150", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 11, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">92</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "492", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 12</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 12, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">492</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "81", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "130", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 13, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "426", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 14, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">426</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "307", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "350", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 15, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">307</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "371", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "310", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 16, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">371</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "475", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "520", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 17, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">475</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "107", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "170", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 18, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">107</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "341", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "290", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 19, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">341</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "408", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "450", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 20</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 20, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">408</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">450</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "169", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "210", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 21, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">169</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "317", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "270", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 22, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">317</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "480", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "530", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 23, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">530</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "132", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 24, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">132</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "141", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 25, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">141</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "434", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 26, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">434</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "448", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "490", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 27, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "149", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-tick" aria-hidden="true">Jun 28</span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 28, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "103", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "160", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 29, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" data-chart-show="1" style={{ "--chart-value": "446", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-dot" data-chart-show="2" style={{ "--chart-value": "400", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent style={{ width: "150px" }}>
                      <div className="chart-tooltip-label">Jun 30, 2024</div>
                      <div className="chart-tooltip-item" data-chart-show="1">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Page Views</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                      <div className="chart-tooltip-item" data-chart-show="2">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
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
