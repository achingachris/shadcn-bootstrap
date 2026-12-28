import * as React from "react";

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function ChartAreaInteractive() {
  return (
    <Card>
      <CardHeader className="border-bottom">
        <CardTitle>Area Chart - Interactive</CardTitle>
        <CardDescription>Showing total visitors for the last 3 months</CardDescription>
        <CardAction>
          <NativeSelect size="sm" className="chart-range" aria-label="Time range">
            <NativeSelectOption value="90d">Last 3 months</NativeSelectOption>
            <NativeSelectOption value="30d">Last 30 days</NativeSelectOption>
            <NativeSelectOption value="7d">Last 7 days</NativeSelectOption>
          </NativeSelect>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ChartContainer style={{ "--sb-chart-aspect-ratio": "auto", "--sb-chart-min-height": "15.625rem" } as React.CSSProperties}>
          <div className="chart-plot" role="group" aria-label="Desktop and mobile visitors per day, April to June 2024">
            <div className="chart-area chart-smooth chart-gradient" style={{ "--sb-chart-max": "1100" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-series" style={{ "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}>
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
                <span className="chart-segment" data-chart-range="2" style={{ "--sb-chart-prev": "280", "--sb-chart-from": "230", "--sb-chart-to": "200", "--sb-chart-next": "410" } as React.CSSProperties}></span>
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
                <span className="chart-segment" data-chart-range="3" style={{ "--sb-chart-prev": "270", "--sb-chart-from": "530", "--sb-chart-to": "180", "--sb-chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "530", "--sb-chart-from": "180", "--sb-chart-to": "190", "--sb-chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "180", "--sb-chart-from": "190", "--sb-chart-to": "380", "--sb-chart-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "190", "--sb-chart-from": "380", "--sb-chart-to": "490", "--sb-chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "380", "--sb-chart-from": "490", "--sb-chart-to": "200", "--sb-chart-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "490", "--sb-chart-from": "200", "--sb-chart-to": "160", "--sb-chart-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "200", "--sb-chart-from": "160", "--sb-chart-to": "400" } as React.CSSProperties}></span>
              </div>
              <div className="chart-series" style={{ "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--sb-chart-from": "372", "--sb-chart-to": "277", "--sb-chart-next": "287", "--sb-chart-base-from": "150", "--sb-chart-base-to": "180", "--sb-chart-base-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "372", "--sb-chart-from": "277", "--sb-chart-to": "287", "--sb-chart-next": "502", "--sb-chart-base-prev": "150", "--sb-chart-base-from": "180", "--sb-chart-base-to": "120", "--sb-chart-base-next": "260" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "277", "--sb-chart-from": "287", "--sb-chart-to": "502", "--sb-chart-next": "663", "--sb-chart-base-prev": "180", "--sb-chart-base-from": "120", "--sb-chart-base-to": "260", "--sb-chart-base-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "287", "--sb-chart-from": "502", "--sb-chart-to": "663", "--sb-chart-next": "641", "--sb-chart-base-prev": "120", "--sb-chart-base-from": "260", "--sb-chart-base-to": "290", "--sb-chart-base-next": "340" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "502", "--sb-chart-from": "663", "--sb-chart-to": "641", "--sb-chart-next": "425", "--sb-chart-base-prev": "260", "--sb-chart-base-from": "290", "--sb-chart-base-to": "340", "--sb-chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "663", "--sb-chart-from": "641", "--sb-chart-to": "425", "--sb-chart-next": "729", "--sb-chart-base-prev": "290", "--sb-chart-base-from": "340", "--sb-chart-base-to": "180", "--sb-chart-base-next": "320" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "641", "--sb-chart-from": "425", "--sb-chart-to": "729", "--sb-chart-next": "169", "--sb-chart-base-prev": "340", "--sb-chart-base-from": "180", "--sb-chart-base-to": "320", "--sb-chart-base-next": "110" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "425", "--sb-chart-from": "729", "--sb-chart-to": "169", "--sb-chart-next": "451", "--sb-chart-base-prev": "180", "--sb-chart-base-from": "320", "--sb-chart-base-to": "110", "--sb-chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "729", "--sb-chart-from": "169", "--sb-chart-to": "451", "--sb-chart-next": "677", "--sb-chart-base-prev": "320", "--sb-chart-base-from": "110", "--sb-chart-base-to": "190", "--sb-chart-base-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "169", "--sb-chart-from": "451", "--sb-chart-to": "677", "--sb-chart-next": "502", "--sb-chart-base-prev": "110", "--sb-chart-base-from": "190", "--sb-chart-base-to": "350", "--sb-chart-base-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "451", "--sb-chart-from": "677", "--sb-chart-to": "502", "--sb-chart-next": "722", "--sb-chart-base-prev": "190", "--sb-chart-base-from": "350", "--sb-chart-base-to": "210", "--sb-chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "677", "--sb-chart-from": "502", "--sb-chart-to": "722", "--sb-chart-next": "357", "--sb-chart-base-prev": "350", "--sb-chart-base-from": "210", "--sb-chart-base-to": "380", "--sb-chart-base-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "502", "--sb-chart-from": "722", "--sb-chart-to": "357", "--sb-chart-next": "290", "--sb-chart-base-prev": "210", "--sb-chart-base-from": "380", "--sb-chart-base-to": "220", "--sb-chart-base-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "722", "--sb-chart-from": "357", "--sb-chart-to": "290", "--sb-chart-next": "328", "--sb-chart-base-prev": "380", "--sb-chart-base-from": "220", "--sb-chart-base-to": "170", "--sb-chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "357", "--sb-chart-from": "290", "--sb-chart-to": "328", "--sb-chart-next": "806", "--sb-chart-base-prev": "220", "--sb-chart-base-from": "170", "--sb-chart-base-to": "190", "--sb-chart-base-next": "360" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "290", "--sb-chart-from": "328", "--sb-chart-to": "806", "--sb-chart-next": "774", "--sb-chart-base-prev": "170", "--sb-chart-base-from": "190", "--sb-chart-base-to": "360", "--sb-chart-base-next": "410" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "328", "--sb-chart-from": "806", "--sb-chart-to": "774", "--sb-chart-next": "423", "--sb-chart-base-prev": "190", "--sb-chart-base-from": "360", "--sb-chart-base-to": "410", "--sb-chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "806", "--sb-chart-from": "774", "--sb-chart-to": "423", "--sb-chart-next": "239", "--sb-chart-base-prev": "360", "--sb-chart-base-from": "410", "--sb-chart-base-to": "180", "--sb-chart-base-next": "150" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "774", "--sb-chart-from": "423", "--sb-chart-to": "239", "--sb-chart-next": "337", "--sb-chart-base-prev": "410", "--sb-chart-base-from": "180", "--sb-chart-base-to": "150", "--sb-chart-base-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "423", "--sb-chart-from": "239", "--sb-chart-to": "337", "--sb-chart-next": "394", "--sb-chart-base-prev": "180", "--sb-chart-base-from": "150", "--sb-chart-base-to": "200", "--sb-chart-base-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "239", "--sb-chart-from": "337", "--sb-chart-to": "394", "--sb-chart-next": "368", "--sb-chart-base-prev": "150", "--sb-chart-base-from": "200", "--sb-chart-base-to": "170", "--sb-chart-base-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "337", "--sb-chart-from": "394", "--sb-chart-to": "368", "--sb-chart-next": "677", "--sb-chart-base-prev": "200", "--sb-chart-base-from": "170", "--sb-chart-base-to": "230", "--sb-chart-base-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "394", "--sb-chart-from": "368", "--sb-chart-to": "677", "--sb-chart-next": "465", "--sb-chart-base-prev": "170", "--sb-chart-base-from": "230", "--sb-chart-base-to": "290", "--sb-chart-base-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "368", "--sb-chart-from": "677", "--sb-chart-to": "465", "--sb-chart-next": "205", "--sb-chart-base-prev": "230", "--sb-chart-base-from": "290", "--sb-chart-base-to": "250", "--sb-chart-base-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "677", "--sb-chart-from": "465", "--sb-chart-to": "205", "--sb-chart-next": "803", "--sb-chart-base-prev": "290", "--sb-chart-base-from": "250", "--sb-chart-base-to": "130", "--sb-chart-base-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "465", "--sb-chart-from": "205", "--sb-chart-to": "803", "--sb-chart-next": "302", "--sb-chart-base-prev": "250", "--sb-chart-base-from": "130", "--sb-chart-base-to": "420", "--sb-chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "205", "--sb-chart-from": "803", "--sb-chart-to": "302", "--sb-chart-next": "555", "--sb-chart-base-prev": "130", "--sb-chart-base-from": "420", "--sb-chart-base-to": "180", "--sb-chart-base-next": "240" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "803", "--sb-chart-from": "302", "--sb-chart-to": "555", "--sb-chart-next": "834", "--sb-chart-base-prev": "420", "--sb-chart-base-from": "180", "--sb-chart-base-to": "240", "--sb-chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "302", "--sb-chart-from": "555", "--sb-chart-to": "834", "--sb-chart-next": "385", "--sb-chart-base-prev": "180", "--sb-chart-base-from": "240", "--sb-chart-base-to": "380", "--sb-chart-base-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "555", "--sb-chart-from": "834", "--sb-chart-to": "385", "--sb-chart-next": "603", "--sb-chart-base-prev": "240", "--sb-chart-base-from": "380", "--sb-chart-base-to": "220", "--sb-chart-base-next": "310" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "834", "--sb-chart-from": "385", "--sb-chart-to": "603", "--sb-chart-next": "437", "--sb-chart-base-prev": "380", "--sb-chart-base-from": "220", "--sb-chart-base-to": "310", "--sb-chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "385", "--sb-chart-from": "603", "--sb-chart-to": "437", "--sb-chart-next": "805", "--sb-chart-base-prev": "220", "--sb-chart-base-from": "310", "--sb-chart-base-to": "190", "--sb-chart-base-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "603", "--sb-chart-from": "437", "--sb-chart-to": "805", "--sb-chart-next": "871", "--sb-chart-base-prev": "310", "--sb-chart-base-from": "190", "--sb-chart-base-to": "420", "--sb-chart-base-next": "390" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "437", "--sb-chart-from": "805", "--sb-chart-to": "871", "--sb-chart-next": "1018", "--sb-chart-base-prev": "190", "--sb-chart-base-from": "420", "--sb-chart-base-to": "390", "--sb-chart-base-next": "520" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "805", "--sb-chart-from": "871", "--sb-chart-to": "1018", "--sb-chart-next": "688", "--sb-chart-base-prev": "420", "--sb-chart-base-from": "390", "--sb-chart-base-to": "520", "--sb-chart-base-next": "300" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "871", "--sb-chart-from": "1018", "--sb-chart-to": "688", "--sb-chart-next": "359", "--sb-chart-base-prev": "390", "--sb-chart-base-from": "520", "--sb-chart-base-to": "300", "--sb-chart-base-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "1018", "--sb-chart-from": "688", "--sb-chart-to": "359", "--sb-chart-next": "407", "--sb-chart-base-prev": "520", "--sb-chart-base-from": "300", "--sb-chart-base-to": "210", "--sb-chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "688", "--sb-chart-from": "359", "--sb-chart-to": "407", "--sb-chart-next": "623", "--sb-chart-base-prev": "300", "--sb-chart-base-from": "210", "--sb-chart-base-to": "180", "--sb-chart-base-next": "330" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "359", "--sb-chart-from": "407", "--sb-chart-to": "623", "--sb-chart-next": "605", "--sb-chart-base-prev": "210", "--sb-chart-base-from": "180", "--sb-chart-base-to": "330", "--sb-chart-base-next": "270" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "407", "--sb-chart-from": "623", "--sb-chart-to": "605", "--sb-chart-next": "437", "--sb-chart-base-prev": "180", "--sb-chart-base-from": "330", "--sb-chart-base-to": "270", "--sb-chart-base-next": "240" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "623", "--sb-chart-from": "605", "--sb-chart-to": "437", "--sb-chart-next": "357", "--sb-chart-base-prev": "330", "--sb-chart-base-from": "270", "--sb-chart-base-to": "240", "--sb-chart-base-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "605", "--sb-chart-from": "437", "--sb-chart-to": "357", "--sb-chart-next": "938", "--sb-chart-base-prev": "270", "--sb-chart-base-from": "240", "--sb-chart-base-to": "160", "--sb-chart-base-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "437", "--sb-chart-from": "357", "--sb-chart-to": "938", "--sb-chart-next": "853", "--sb-chart-base-prev": "240", "--sb-chart-base-from": "160", "--sb-chart-base-to": "490", "--sb-chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "357", "--sb-chart-from": "938", "--sb-chart-to": "853", "--sb-chart-next": "738", "--sb-chart-base-prev": "160", "--sb-chart-base-from": "490", "--sb-chart-base-to": "380", "--sb-chart-base-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "938", "--sb-chart-from": "853", "--sb-chart-to": "738", "--sb-chart-next": "919", "--sb-chart-base-prev": "490", "--sb-chart-base-from": "380", "--sb-chart-base-to": "400", "--sb-chart-base-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "853", "--sb-chart-from": "738", "--sb-chart-to": "919", "--sb-chart-next": "665", "--sb-chart-base-prev": "380", "--sb-chart-base-from": "400", "--sb-chart-base-to": "420", "--sb-chart-base-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "738", "--sb-chart-from": "919", "--sb-chart-to": "665", "--sb-chart-next": "415", "--sb-chart-base-prev": "400", "--sb-chart-base-from": "420", "--sb-chart-base-to": "350", "--sb-chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "919", "--sb-chart-from": "665", "--sb-chart-to": "415", "--sb-chart-next": "407", "--sb-chart-base-prev": "420", "--sb-chart-base-from": "350", "--sb-chart-base-to": "180", "--sb-chart-base-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "665", "--sb-chart-from": "415", "--sb-chart-to": "407", "--sb-chart-next": "222", "--sb-chart-base-prev": "350", "--sb-chart-base-from": "180", "--sb-chart-base-to": "230", "--sb-chart-base-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "415", "--sb-chart-from": "407", "--sb-chart-to": "222", "--sb-chart-next": "201", "--sb-chart-base-prev": "180", "--sb-chart-base-from": "230", "--sb-chart-base-to": "140", "--sb-chart-base-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "407", "--sb-chart-from": "222", "--sb-chart-to": "201", "--sb-chart-next": "542", "--sb-chart-base-prev": "230", "--sb-chart-base-from": "140", "--sb-chart-base-to": "120", "--sb-chart-base-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "222", "--sb-chart-from": "201", "--sb-chart-to": "542", "--sb-chart-next": "514", "--sb-chart-base-prev": "140", "--sb-chart-base-from": "120", "--sb-chart-base-to": "290", "--sb-chart-base-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "201", "--sb-chart-from": "542", "--sb-chart-to": "514", "--sb-chart-next": "451", "--sb-chart-base-prev": "120", "--sb-chart-base-from": "290", "--sb-chart-base-to": "220", "--sb-chart-base-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "542", "--sb-chart-from": "514", "--sb-chart-to": "451", "--sb-chart-next": "383", "--sb-chart-base-prev": "290", "--sb-chart-base-from": "220", "--sb-chart-base-to": "250", "--sb-chart-base-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "514", "--sb-chart-from": "451", "--sb-chart-to": "383", "--sb-chart-next": "880", "--sb-chart-base-prev": "220", "--sb-chart-base-from": "250", "--sb-chart-base-to": "170", "--sb-chart-base-next": "460" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "451", "--sb-chart-from": "383", "--sb-chart-to": "880", "--sb-chart-next": "423", "--sb-chart-base-prev": "250", "--sb-chart-base-from": "170", "--sb-chart-base-to": "460", "--sb-chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "383", "--sb-chart-from": "880", "--sb-chart-to": "423", "--sb-chart-next": "208", "--sb-chart-base-prev": "170", "--sb-chart-base-from": "460", "--sb-chart-base-to": "190", "--sb-chart-base-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "880", "--sb-chart-from": "423", "--sb-chart-to": "208", "--sb-chart-next": "620", "--sb-chart-base-prev": "460", "--sb-chart-base-from": "190", "--sb-chart-base-to": "130", "--sb-chart-base-next": "280" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "423", "--sb-chart-from": "208", "--sb-chart-to": "620", "--sb-chart-next": "408", "--sb-chart-base-prev": "190", "--sb-chart-base-from": "130", "--sb-chart-base-to": "280", "--sb-chart-base-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "208", "--sb-chart-from": "620", "--sb-chart-to": "408", "--sb-chart-next": "378", "--sb-chart-base-prev": "130", "--sb-chart-base-from": "280", "--sb-chart-base-to": "230", "--sb-chart-base-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" data-chart-range="2" style={{ "--sb-chart-prev": "620", "--sb-chart-from": "408", "--sb-chart-to": "378", "--sb-chart-next": "880", "--sb-chart-base-prev": "280", "--sb-chart-base-from": "230", "--sb-chart-base-to": "200", "--sb-chart-base-next": "410" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "408", "--sb-chart-from": "378", "--sb-chart-to": "880", "--sb-chart-next": "263", "--sb-chart-base-prev": "230", "--sb-chart-base-from": "200", "--sb-chart-base-to": "410", "--sb-chart-base-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "378", "--sb-chart-from": "880", "--sb-chart-to": "263", "--sb-chart-next": "819", "--sb-chart-base-prev": "200", "--sb-chart-base-from": "410", "--sb-chart-base-to": "160", "--sb-chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "880", "--sb-chart-from": "263", "--sb-chart-to": "819", "--sb-chart-next": "228", "--sb-chart-base-prev": "410", "--sb-chart-base-from": "160", "--sb-chart-base-to": "380", "--sb-chart-base-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "263", "--sb-chart-from": "819", "--sb-chart-to": "228", "--sb-chart-next": "544", "--sb-chart-base-prev": "160", "--sb-chart-base-from": "380", "--sb-chart-base-to": "140", "--sb-chart-base-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "819", "--sb-chart-from": "228", "--sb-chart-to": "544", "--sb-chart-next": "693", "--sb-chart-base-prev": "380", "--sb-chart-base-from": "140", "--sb-chart-base-to": "250", "--sb-chart-base-next": "370" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "228", "--sb-chart-from": "544", "--sb-chart-to": "693", "--sb-chart-next": "705", "--sb-chart-base-prev": "140", "--sb-chart-base-from": "250", "--sb-chart-base-to": "370", "--sb-chart-base-next": "320" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "544", "--sb-chart-from": "693", "--sb-chart-to": "705", "--sb-chart-next": "918", "--sb-chart-base-prev": "250", "--sb-chart-base-from": "370", "--sb-chart-base-to": "320", "--sb-chart-base-next": "480" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "693", "--sb-chart-from": "705", "--sb-chart-to": "918", "--sb-chart-next": "355", "--sb-chart-base-prev": "370", "--sb-chart-base-from": "320", "--sb-chart-base-to": "480", "--sb-chart-base-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "705", "--sb-chart-from": "918", "--sb-chart-to": "355", "--sb-chart-next": "242", "--sb-chart-base-prev": "320", "--sb-chart-base-from": "480", "--sb-chart-base-to": "200", "--sb-chart-base-next": "150" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "918", "--sb-chart-from": "355", "--sb-chart-to": "242", "--sb-chart-next": "912", "--sb-chart-base-prev": "480", "--sb-chart-base-from": "200", "--sb-chart-base-to": "150", "--sb-chart-base-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "355", "--sb-chart-from": "242", "--sb-chart-to": "912", "--sb-chart-next": "211", "--sb-chart-base-prev": "200", "--sb-chart-base-from": "150", "--sb-chart-base-to": "420", "--sb-chart-base-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "242", "--sb-chart-from": "912", "--sb-chart-to": "211", "--sb-chart-next": "806", "--sb-chart-base-prev": "150", "--sb-chart-base-from": "420", "--sb-chart-base-to": "130", "--sb-chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "912", "--sb-chart-from": "211", "--sb-chart-to": "806", "--sb-chart-next": "657", "--sb-chart-base-prev": "420", "--sb-chart-base-from": "130", "--sb-chart-base-to": "380", "--sb-chart-base-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "211", "--sb-chart-from": "806", "--sb-chart-to": "657", "--sb-chart-next": "681", "--sb-chart-base-prev": "130", "--sb-chart-base-from": "380", "--sb-chart-base-to": "350", "--sb-chart-base-next": "310" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "806", "--sb-chart-from": "657", "--sb-chart-to": "681", "--sb-chart-next": "995", "--sb-chart-base-prev": "380", "--sb-chart-base-from": "350", "--sb-chart-base-to": "310", "--sb-chart-base-next": "520" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "657", "--sb-chart-from": "681", "--sb-chart-to": "995", "--sb-chart-next": "277", "--sb-chart-base-prev": "350", "--sb-chart-base-from": "310", "--sb-chart-base-to": "520", "--sb-chart-base-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "681", "--sb-chart-from": "995", "--sb-chart-to": "277", "--sb-chart-next": "631", "--sb-chart-base-prev": "310", "--sb-chart-base-from": "520", "--sb-chart-base-to": "170", "--sb-chart-base-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "995", "--sb-chart-from": "277", "--sb-chart-to": "631", "--sb-chart-next": "858", "--sb-chart-base-prev": "520", "--sb-chart-base-from": "170", "--sb-chart-base-to": "290", "--sb-chart-base-next": "450" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "277", "--sb-chart-from": "631", "--sb-chart-to": "858", "--sb-chart-next": "379", "--sb-chart-base-prev": "170", "--sb-chart-base-from": "290", "--sb-chart-base-to": "450", "--sb-chart-base-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "631", "--sb-chart-from": "858", "--sb-chart-to": "379", "--sb-chart-next": "587", "--sb-chart-base-prev": "290", "--sb-chart-base-from": "450", "--sb-chart-base-to": "210", "--sb-chart-base-next": "270" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "858", "--sb-chart-from": "379", "--sb-chart-to": "587", "--sb-chart-next": "1010", "--sb-chart-base-prev": "450", "--sb-chart-base-from": "210", "--sb-chart-base-to": "270", "--sb-chart-base-next": "530" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "379", "--sb-chart-from": "587", "--sb-chart-to": "1010", "--sb-chart-next": "312", "--sb-chart-base-prev": "210", "--sb-chart-base-from": "270", "--sb-chart-base-to": "530", "--sb-chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" data-chart-range="3" style={{ "--sb-chart-prev": "587", "--sb-chart-from": "1010", "--sb-chart-to": "312", "--sb-chart-next": "331", "--sb-chart-base-prev": "270", "--sb-chart-base-from": "530", "--sb-chart-base-to": "180", "--sb-chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "1010", "--sb-chart-from": "312", "--sb-chart-to": "331", "--sb-chart-next": "814", "--sb-chart-base-prev": "530", "--sb-chart-base-from": "180", "--sb-chart-base-to": "190", "--sb-chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "312", "--sb-chart-from": "331", "--sb-chart-to": "814", "--sb-chart-next": "938", "--sb-chart-base-prev": "180", "--sb-chart-base-from": "190", "--sb-chart-base-to": "380", "--sb-chart-base-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "331", "--sb-chart-from": "814", "--sb-chart-to": "938", "--sb-chart-next": "349", "--sb-chart-base-prev": "190", "--sb-chart-base-from": "380", "--sb-chart-base-to": "490", "--sb-chart-base-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "814", "--sb-chart-from": "938", "--sb-chart-to": "349", "--sb-chart-next": "263", "--sb-chart-base-prev": "380", "--sb-chart-base-from": "490", "--sb-chart-base-to": "200", "--sb-chart-base-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "938", "--sb-chart-from": "349", "--sb-chart-to": "263", "--sb-chart-next": "846", "--sb-chart-base-prev": "490", "--sb-chart-base-from": "200", "--sb-chart-base-to": "160", "--sb-chart-base-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--sb-chart-prev": "349", "--sb-chart-from": "263", "--sb-chart-to": "846", "--sb-chart-base-prev": "200", "--sb-chart-base-from": "160", "--sb-chart-base-to": "400" } as React.CSSProperties}></span>
              </div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "150", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "372", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">Apr 1</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 1, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">222</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "277", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 2, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">97</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "120", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "287", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 3, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">167</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "260", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "502", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 4, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">260</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">242</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "663", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 5, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">373</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "340", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "641", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 6, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">301</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "425", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 7, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">245</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "320", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "729", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 8, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">409</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "110", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "169", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">Apr 9</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 9, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">110</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">59</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "451", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 10, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">261</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "350", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "677", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 11, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">327</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "210", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "502", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 12, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">292</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "722", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 13, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">342</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "220", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "357", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 14, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "170", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 15, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "328", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 16, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "360", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "806", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">Apr 17</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 17, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">360</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "410", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "774", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 18, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">364</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "423", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 19, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">243</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "150", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "239", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 20, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">89</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "337", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 21, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "170", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "394", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 22, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">224</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "230", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "368", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 23, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "677", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 24, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">387</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "250", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "465", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">Apr 25</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 25, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">215</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "130", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "205", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 26, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">75</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "803", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 27, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">383</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "302", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 28, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">122</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "240", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "555", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 29, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "834", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 30, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">454</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "220", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "385", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 1, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">165</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "310", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "603", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 2, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "437", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">May 3</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 3, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">247</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "805", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 4, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "390", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "871", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 5, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">390</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">481</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "520", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "1018", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 6, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">498</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "300", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "688", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 7, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">300</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">388</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "210", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "359", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 8, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "407", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 9, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">227</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "330", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "623", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 10, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">330</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "270", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "605", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">May 11</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 11, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">335</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "240", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "437", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 12, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "160", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "357", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 13, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "490", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "938", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 14, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "853", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 15, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">473</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "400", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "738", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 16, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">338</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "919", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 17, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">499</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "350", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "665", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 18, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "415", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">May 19</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 19, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">235</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "230", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "407", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 20, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">177</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "140", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "222", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 21, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">82</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "120", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "201", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 22, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "542", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 23, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">252</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "220", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "514", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 24, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "250", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "451", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 25, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">201</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "170", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "383", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 26, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">213</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "460", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "880", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">May 27</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 27, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">460</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "423", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 28, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">233</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "130", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "208", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 29, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">78</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "280", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "620", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 30, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">280</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" data-chart-range="2">
                  <span className="chart-dot" style={{ "--sb-chart-value": "230", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "408", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="2" aria-hidden="true">May 31</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 31, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "378", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 1, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "410", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "880", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 2, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">470</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "160", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "263", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 3, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "819", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1 2" aria-hidden="true">Jun 4</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 4, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">439</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "140", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "228", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 5, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">88</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "250", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "544", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 6, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "370", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "693", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 7, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">370</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">323</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "320", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "705", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="2" aria-hidden="true">Jun 8</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 8, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "480", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "918", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 9, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">438</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "355", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 10, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">155</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "150", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "242", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 11, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">92</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "420", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "912", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1 2" aria-hidden="true">Jun 12</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 12, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">492</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "130", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "211", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 13, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "806", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 14, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">426</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "350", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "657", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 15, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">307</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "310", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "681", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="2" aria-hidden="true">Jun 16</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 16, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">371</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "520", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "995", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 17, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">475</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "170", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "277", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 18, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">107</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "290", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "631", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 19, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">341</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "450", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "858", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1 2" aria-hidden="true">Jun 20</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 20, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">450</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">408</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "210", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "379", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 21, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">169</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "270", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "587", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 22, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">317</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" data-chart-range="3">
                  <span className="chart-dot" style={{ "--sb-chart-value": "530", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "1010", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 23</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 23, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">530</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "180", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "312", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="2 3" aria-hidden="true">Jun 24</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 24, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">132</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "190", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "331", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 25</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 25, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">141</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "380", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "814", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 26</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 26, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">434</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "490", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "938", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 27</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 27, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "200", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "349", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1 2 3" aria-hidden="true">Jun 28</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 28, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "160", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "263", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 29</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 29, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--sb-chart-value": "400", "--sb-chart-series-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--sb-chart-value": "846", "--sb-chart-series-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 30</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 30, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--sb-chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
              </div>
            </div>
          </div>
          <ChartLegend>
            <ChartLegendContent>
              <div className="chart-legend-item">
                <span className="chart-legend-swatch" style={{ backgroundColor: "var(--chart-1)" }}></span>
                Desktop
              </div>
              <div className="chart-legend-item">
                <span className="chart-legend-swatch" style={{ backgroundColor: "var(--chart-2)" }}></span>
                Mobile
              </div>
            </ChartLegendContent>
          </ChartLegend>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
