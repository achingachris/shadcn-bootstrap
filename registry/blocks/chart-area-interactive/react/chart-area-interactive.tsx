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
            <div className="chart-area chart-smooth chart-gradient" style={{ "--chart-max": "1100" } as React.CSSProperties}>
              <div className="chart-grid"></div>
              <div className="chart-series" style={{ "--chart-color": "var(--chart-2)" } as React.CSSProperties}>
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
                <span className="chart-segment" data-chart-range="2" style={{ "--chart-prev": "280", "--chart-from": "230", "--chart-to": "200", "--chart-next": "410" } as React.CSSProperties}></span>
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
                <span className="chart-segment" data-chart-range="3" style={{ "--chart-prev": "270", "--chart-from": "530", "--chart-to": "180", "--chart-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "530", "--chart-from": "180", "--chart-to": "190", "--chart-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "180", "--chart-from": "190", "--chart-to": "380", "--chart-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "190", "--chart-from": "380", "--chart-to": "490", "--chart-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "380", "--chart-from": "490", "--chart-to": "200", "--chart-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "490", "--chart-from": "200", "--chart-to": "160", "--chart-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "200", "--chart-from": "160", "--chart-to": "400" } as React.CSSProperties}></span>
              </div>
              <div className="chart-series" style={{ "--chart-color": "var(--chart-1)" } as React.CSSProperties}>
                <span className="chart-segment" style={{ "--chart-from": "372", "--chart-to": "277", "--chart-next": "287", "--chart-base-from": "150", "--chart-base-to": "180", "--chart-base-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "372", "--chart-from": "277", "--chart-to": "287", "--chart-next": "502", "--chart-base-prev": "150", "--chart-base-from": "180", "--chart-base-to": "120", "--chart-base-next": "260" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "277", "--chart-from": "287", "--chart-to": "502", "--chart-next": "663", "--chart-base-prev": "180", "--chart-base-from": "120", "--chart-base-to": "260", "--chart-base-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "287", "--chart-from": "502", "--chart-to": "663", "--chart-next": "641", "--chart-base-prev": "120", "--chart-base-from": "260", "--chart-base-to": "290", "--chart-base-next": "340" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "502", "--chart-from": "663", "--chart-to": "641", "--chart-next": "425", "--chart-base-prev": "260", "--chart-base-from": "290", "--chart-base-to": "340", "--chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "663", "--chart-from": "641", "--chart-to": "425", "--chart-next": "729", "--chart-base-prev": "290", "--chart-base-from": "340", "--chart-base-to": "180", "--chart-base-next": "320" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "641", "--chart-from": "425", "--chart-to": "729", "--chart-next": "169", "--chart-base-prev": "340", "--chart-base-from": "180", "--chart-base-to": "320", "--chart-base-next": "110" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "425", "--chart-from": "729", "--chart-to": "169", "--chart-next": "451", "--chart-base-prev": "180", "--chart-base-from": "320", "--chart-base-to": "110", "--chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "729", "--chart-from": "169", "--chart-to": "451", "--chart-next": "677", "--chart-base-prev": "320", "--chart-base-from": "110", "--chart-base-to": "190", "--chart-base-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "169", "--chart-from": "451", "--chart-to": "677", "--chart-next": "502", "--chart-base-prev": "110", "--chart-base-from": "190", "--chart-base-to": "350", "--chart-base-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "451", "--chart-from": "677", "--chart-to": "502", "--chart-next": "722", "--chart-base-prev": "190", "--chart-base-from": "350", "--chart-base-to": "210", "--chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "677", "--chart-from": "502", "--chart-to": "722", "--chart-next": "357", "--chart-base-prev": "350", "--chart-base-from": "210", "--chart-base-to": "380", "--chart-base-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "502", "--chart-from": "722", "--chart-to": "357", "--chart-next": "290", "--chart-base-prev": "210", "--chart-base-from": "380", "--chart-base-to": "220", "--chart-base-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "722", "--chart-from": "357", "--chart-to": "290", "--chart-next": "328", "--chart-base-prev": "380", "--chart-base-from": "220", "--chart-base-to": "170", "--chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "357", "--chart-from": "290", "--chart-to": "328", "--chart-next": "806", "--chart-base-prev": "220", "--chart-base-from": "170", "--chart-base-to": "190", "--chart-base-next": "360" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "290", "--chart-from": "328", "--chart-to": "806", "--chart-next": "774", "--chart-base-prev": "170", "--chart-base-from": "190", "--chart-base-to": "360", "--chart-base-next": "410" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "328", "--chart-from": "806", "--chart-to": "774", "--chart-next": "423", "--chart-base-prev": "190", "--chart-base-from": "360", "--chart-base-to": "410", "--chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "806", "--chart-from": "774", "--chart-to": "423", "--chart-next": "239", "--chart-base-prev": "360", "--chart-base-from": "410", "--chart-base-to": "180", "--chart-base-next": "150" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "774", "--chart-from": "423", "--chart-to": "239", "--chart-next": "337", "--chart-base-prev": "410", "--chart-base-from": "180", "--chart-base-to": "150", "--chart-base-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "423", "--chart-from": "239", "--chart-to": "337", "--chart-next": "394", "--chart-base-prev": "180", "--chart-base-from": "150", "--chart-base-to": "200", "--chart-base-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "239", "--chart-from": "337", "--chart-to": "394", "--chart-next": "368", "--chart-base-prev": "150", "--chart-base-from": "200", "--chart-base-to": "170", "--chart-base-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "337", "--chart-from": "394", "--chart-to": "368", "--chart-next": "677", "--chart-base-prev": "200", "--chart-base-from": "170", "--chart-base-to": "230", "--chart-base-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "394", "--chart-from": "368", "--chart-to": "677", "--chart-next": "465", "--chart-base-prev": "170", "--chart-base-from": "230", "--chart-base-to": "290", "--chart-base-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "368", "--chart-from": "677", "--chart-to": "465", "--chart-next": "205", "--chart-base-prev": "230", "--chart-base-from": "290", "--chart-base-to": "250", "--chart-base-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "677", "--chart-from": "465", "--chart-to": "205", "--chart-next": "803", "--chart-base-prev": "290", "--chart-base-from": "250", "--chart-base-to": "130", "--chart-base-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "465", "--chart-from": "205", "--chart-to": "803", "--chart-next": "302", "--chart-base-prev": "250", "--chart-base-from": "130", "--chart-base-to": "420", "--chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "205", "--chart-from": "803", "--chart-to": "302", "--chart-next": "555", "--chart-base-prev": "130", "--chart-base-from": "420", "--chart-base-to": "180", "--chart-base-next": "240" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "803", "--chart-from": "302", "--chart-to": "555", "--chart-next": "834", "--chart-base-prev": "420", "--chart-base-from": "180", "--chart-base-to": "240", "--chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "302", "--chart-from": "555", "--chart-to": "834", "--chart-next": "385", "--chart-base-prev": "180", "--chart-base-from": "240", "--chart-base-to": "380", "--chart-base-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "555", "--chart-from": "834", "--chart-to": "385", "--chart-next": "603", "--chart-base-prev": "240", "--chart-base-from": "380", "--chart-base-to": "220", "--chart-base-next": "310" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "834", "--chart-from": "385", "--chart-to": "603", "--chart-next": "437", "--chart-base-prev": "380", "--chart-base-from": "220", "--chart-base-to": "310", "--chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "385", "--chart-from": "603", "--chart-to": "437", "--chart-next": "805", "--chart-base-prev": "220", "--chart-base-from": "310", "--chart-base-to": "190", "--chart-base-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "603", "--chart-from": "437", "--chart-to": "805", "--chart-next": "871", "--chart-base-prev": "310", "--chart-base-from": "190", "--chart-base-to": "420", "--chart-base-next": "390" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "437", "--chart-from": "805", "--chart-to": "871", "--chart-next": "1018", "--chart-base-prev": "190", "--chart-base-from": "420", "--chart-base-to": "390", "--chart-base-next": "520" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "805", "--chart-from": "871", "--chart-to": "1018", "--chart-next": "688", "--chart-base-prev": "420", "--chart-base-from": "390", "--chart-base-to": "520", "--chart-base-next": "300" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "871", "--chart-from": "1018", "--chart-to": "688", "--chart-next": "359", "--chart-base-prev": "390", "--chart-base-from": "520", "--chart-base-to": "300", "--chart-base-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "1018", "--chart-from": "688", "--chart-to": "359", "--chart-next": "407", "--chart-base-prev": "520", "--chart-base-from": "300", "--chart-base-to": "210", "--chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "688", "--chart-from": "359", "--chart-to": "407", "--chart-next": "623", "--chart-base-prev": "300", "--chart-base-from": "210", "--chart-base-to": "180", "--chart-base-next": "330" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "359", "--chart-from": "407", "--chart-to": "623", "--chart-next": "605", "--chart-base-prev": "210", "--chart-base-from": "180", "--chart-base-to": "330", "--chart-base-next": "270" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "407", "--chart-from": "623", "--chart-to": "605", "--chart-next": "437", "--chart-base-prev": "180", "--chart-base-from": "330", "--chart-base-to": "270", "--chart-base-next": "240" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "623", "--chart-from": "605", "--chart-to": "437", "--chart-next": "357", "--chart-base-prev": "330", "--chart-base-from": "270", "--chart-base-to": "240", "--chart-base-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "605", "--chart-from": "437", "--chart-to": "357", "--chart-next": "938", "--chart-base-prev": "270", "--chart-base-from": "240", "--chart-base-to": "160", "--chart-base-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "437", "--chart-from": "357", "--chart-to": "938", "--chart-next": "853", "--chart-base-prev": "240", "--chart-base-from": "160", "--chart-base-to": "490", "--chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "357", "--chart-from": "938", "--chart-to": "853", "--chart-next": "738", "--chart-base-prev": "160", "--chart-base-from": "490", "--chart-base-to": "380", "--chart-base-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "938", "--chart-from": "853", "--chart-to": "738", "--chart-next": "919", "--chart-base-prev": "490", "--chart-base-from": "380", "--chart-base-to": "400", "--chart-base-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "853", "--chart-from": "738", "--chart-to": "919", "--chart-next": "665", "--chart-base-prev": "380", "--chart-base-from": "400", "--chart-base-to": "420", "--chart-base-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "738", "--chart-from": "919", "--chart-to": "665", "--chart-next": "415", "--chart-base-prev": "400", "--chart-base-from": "420", "--chart-base-to": "350", "--chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "919", "--chart-from": "665", "--chart-to": "415", "--chart-next": "407", "--chart-base-prev": "420", "--chart-base-from": "350", "--chart-base-to": "180", "--chart-base-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "665", "--chart-from": "415", "--chart-to": "407", "--chart-next": "222", "--chart-base-prev": "350", "--chart-base-from": "180", "--chart-base-to": "230", "--chart-base-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "415", "--chart-from": "407", "--chart-to": "222", "--chart-next": "201", "--chart-base-prev": "180", "--chart-base-from": "230", "--chart-base-to": "140", "--chart-base-next": "120" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "407", "--chart-from": "222", "--chart-to": "201", "--chart-next": "542", "--chart-base-prev": "230", "--chart-base-from": "140", "--chart-base-to": "120", "--chart-base-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "222", "--chart-from": "201", "--chart-to": "542", "--chart-next": "514", "--chart-base-prev": "140", "--chart-base-from": "120", "--chart-base-to": "290", "--chart-base-next": "220" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "201", "--chart-from": "542", "--chart-to": "514", "--chart-next": "451", "--chart-base-prev": "120", "--chart-base-from": "290", "--chart-base-to": "220", "--chart-base-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "542", "--chart-from": "514", "--chart-to": "451", "--chart-next": "383", "--chart-base-prev": "290", "--chart-base-from": "220", "--chart-base-to": "250", "--chart-base-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "514", "--chart-from": "451", "--chart-to": "383", "--chart-next": "880", "--chart-base-prev": "220", "--chart-base-from": "250", "--chart-base-to": "170", "--chart-base-next": "460" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "451", "--chart-from": "383", "--chart-to": "880", "--chart-next": "423", "--chart-base-prev": "250", "--chart-base-from": "170", "--chart-base-to": "460", "--chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "383", "--chart-from": "880", "--chart-to": "423", "--chart-next": "208", "--chart-base-prev": "170", "--chart-base-from": "460", "--chart-base-to": "190", "--chart-base-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "880", "--chart-from": "423", "--chart-to": "208", "--chart-next": "620", "--chart-base-prev": "460", "--chart-base-from": "190", "--chart-base-to": "130", "--chart-base-next": "280" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "423", "--chart-from": "208", "--chart-to": "620", "--chart-next": "408", "--chart-base-prev": "190", "--chart-base-from": "130", "--chart-base-to": "280", "--chart-base-next": "230" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "208", "--chart-from": "620", "--chart-to": "408", "--chart-next": "378", "--chart-base-prev": "130", "--chart-base-from": "280", "--chart-base-to": "230", "--chart-base-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" data-chart-range="2" style={{ "--chart-prev": "620", "--chart-from": "408", "--chart-to": "378", "--chart-next": "880", "--chart-base-prev": "280", "--chart-base-from": "230", "--chart-base-to": "200", "--chart-base-next": "410" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "408", "--chart-from": "378", "--chart-to": "880", "--chart-next": "263", "--chart-base-prev": "230", "--chart-base-from": "200", "--chart-base-to": "410", "--chart-base-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "378", "--chart-from": "880", "--chart-to": "263", "--chart-next": "819", "--chart-base-prev": "200", "--chart-base-from": "410", "--chart-base-to": "160", "--chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "880", "--chart-from": "263", "--chart-to": "819", "--chart-next": "228", "--chart-base-prev": "410", "--chart-base-from": "160", "--chart-base-to": "380", "--chart-base-next": "140" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "263", "--chart-from": "819", "--chart-to": "228", "--chart-next": "544", "--chart-base-prev": "160", "--chart-base-from": "380", "--chart-base-to": "140", "--chart-base-next": "250" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "819", "--chart-from": "228", "--chart-to": "544", "--chart-next": "693", "--chart-base-prev": "380", "--chart-base-from": "140", "--chart-base-to": "250", "--chart-base-next": "370" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "228", "--chart-from": "544", "--chart-to": "693", "--chart-next": "705", "--chart-base-prev": "140", "--chart-base-from": "250", "--chart-base-to": "370", "--chart-base-next": "320" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "544", "--chart-from": "693", "--chart-to": "705", "--chart-next": "918", "--chart-base-prev": "250", "--chart-base-from": "370", "--chart-base-to": "320", "--chart-base-next": "480" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "693", "--chart-from": "705", "--chart-to": "918", "--chart-next": "355", "--chart-base-prev": "370", "--chart-base-from": "320", "--chart-base-to": "480", "--chart-base-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "705", "--chart-from": "918", "--chart-to": "355", "--chart-next": "242", "--chart-base-prev": "320", "--chart-base-from": "480", "--chart-base-to": "200", "--chart-base-next": "150" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "918", "--chart-from": "355", "--chart-to": "242", "--chart-next": "912", "--chart-base-prev": "480", "--chart-base-from": "200", "--chart-base-to": "150", "--chart-base-next": "420" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "355", "--chart-from": "242", "--chart-to": "912", "--chart-next": "211", "--chart-base-prev": "200", "--chart-base-from": "150", "--chart-base-to": "420", "--chart-base-next": "130" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "242", "--chart-from": "912", "--chart-to": "211", "--chart-next": "806", "--chart-base-prev": "150", "--chart-base-from": "420", "--chart-base-to": "130", "--chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "912", "--chart-from": "211", "--chart-to": "806", "--chart-next": "657", "--chart-base-prev": "420", "--chart-base-from": "130", "--chart-base-to": "380", "--chart-base-next": "350" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "211", "--chart-from": "806", "--chart-to": "657", "--chart-next": "681", "--chart-base-prev": "130", "--chart-base-from": "380", "--chart-base-to": "350", "--chart-base-next": "310" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "806", "--chart-from": "657", "--chart-to": "681", "--chart-next": "995", "--chart-base-prev": "380", "--chart-base-from": "350", "--chart-base-to": "310", "--chart-base-next": "520" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "657", "--chart-from": "681", "--chart-to": "995", "--chart-next": "277", "--chart-base-prev": "350", "--chart-base-from": "310", "--chart-base-to": "520", "--chart-base-next": "170" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "681", "--chart-from": "995", "--chart-to": "277", "--chart-next": "631", "--chart-base-prev": "310", "--chart-base-from": "520", "--chart-base-to": "170", "--chart-base-next": "290" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "995", "--chart-from": "277", "--chart-to": "631", "--chart-next": "858", "--chart-base-prev": "520", "--chart-base-from": "170", "--chart-base-to": "290", "--chart-base-next": "450" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "277", "--chart-from": "631", "--chart-to": "858", "--chart-next": "379", "--chart-base-prev": "170", "--chart-base-from": "290", "--chart-base-to": "450", "--chart-base-next": "210" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "631", "--chart-from": "858", "--chart-to": "379", "--chart-next": "587", "--chart-base-prev": "290", "--chart-base-from": "450", "--chart-base-to": "210", "--chart-base-next": "270" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "858", "--chart-from": "379", "--chart-to": "587", "--chart-next": "1010", "--chart-base-prev": "450", "--chart-base-from": "210", "--chart-base-to": "270", "--chart-base-next": "530" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "379", "--chart-from": "587", "--chart-to": "1010", "--chart-next": "312", "--chart-base-prev": "210", "--chart-base-from": "270", "--chart-base-to": "530", "--chart-base-next": "180" } as React.CSSProperties}></span>
                <span className="chart-segment" data-chart-range="3" style={{ "--chart-prev": "587", "--chart-from": "1010", "--chart-to": "312", "--chart-next": "331", "--chart-base-prev": "270", "--chart-base-from": "530", "--chart-base-to": "180", "--chart-base-next": "190" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "1010", "--chart-from": "312", "--chart-to": "331", "--chart-next": "814", "--chart-base-prev": "530", "--chart-base-from": "180", "--chart-base-to": "190", "--chart-base-next": "380" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "312", "--chart-from": "331", "--chart-to": "814", "--chart-next": "938", "--chart-base-prev": "180", "--chart-base-from": "190", "--chart-base-to": "380", "--chart-base-next": "490" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "331", "--chart-from": "814", "--chart-to": "938", "--chart-next": "349", "--chart-base-prev": "190", "--chart-base-from": "380", "--chart-base-to": "490", "--chart-base-next": "200" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "814", "--chart-from": "938", "--chart-to": "349", "--chart-next": "263", "--chart-base-prev": "380", "--chart-base-from": "490", "--chart-base-to": "200", "--chart-base-next": "160" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "938", "--chart-from": "349", "--chart-to": "263", "--chart-next": "846", "--chart-base-prev": "490", "--chart-base-from": "200", "--chart-base-to": "160", "--chart-base-next": "400" } as React.CSSProperties}></span>
                <span className="chart-segment" style={{ "--chart-prev": "349", "--chart-from": "263", "--chart-to": "846", "--chart-base-prev": "200", "--chart-base-from": "160", "--chart-base-to": "400" } as React.CSSProperties}></span>
              </div>
              <div className="chart-points" role="list">
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "150", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "372", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">Apr 1</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 1, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">222</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "277", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 2, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">97</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "120", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "287", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 3, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">167</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "260", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "502", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 4, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">260</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">242</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "290", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "663", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 5, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">373</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "340", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "641", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 6, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">301</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "425", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 7, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">245</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "320", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "729", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 8, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">409</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "110", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "169", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">Apr 9</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 9, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">110</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">59</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "451", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 10, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">261</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "350", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "677", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 11, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">327</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "210", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "502", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 12, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">292</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "722", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 13, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">342</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "220", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "357", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 14, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "170", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "290", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 15, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "328", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 16, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "360", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "806", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">Apr 17</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 17, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">360</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">446</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "410", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "774", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 18, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">364</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "423", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 19, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">243</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "150", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "239", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 20, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">89</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "337", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 21, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">137</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "170", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "394", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 22, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">224</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "230", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "368", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 23, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">138</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "290", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "677", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 24, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">387</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "250", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "465", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">Apr 25</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 25, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">215</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "130", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "205", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 26, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">75</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "803", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 27, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">383</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "302", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 28, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">122</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "240", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "555", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 29, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "834", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Apr 30, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">454</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "220", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "385", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 1, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">165</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "310", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "603", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 2, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "437", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">May 3</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 3, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">247</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "805", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 4, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "390", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "871", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 5, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">390</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">481</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "520", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "1018", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 6, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">498</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "300", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "688", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 7, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">300</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">388</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "210", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "359", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 8, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "407", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 9, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">227</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "330", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "623", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 10, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">330</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">293</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "270", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "605", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">May 11</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 11, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">335</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "240", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "437", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 12, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">240</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "160", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "357", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 13, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">197</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "490", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "938", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 14, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "853", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 15, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">473</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "400", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "738", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 16, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">338</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "919", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 17, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">499</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "350", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "665", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 18, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">315</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "415", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">May 19</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 19, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">235</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "230", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "407", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 20, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">177</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "140", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "222", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 21, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">82</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "120", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "201", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 22, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">120</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "290", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "542", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 23, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">252</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "220", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "514", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 24, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">220</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "250", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "451", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 25, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">201</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "170", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "383", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 26, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">213</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "460", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "880", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1" aria-hidden="true">May 27</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 27, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">460</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "423", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 28, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">233</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "130", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "208", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 29, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">78</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "280", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "620", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 30, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">280</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">340</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" data-chart-range="2">
                  <span className="chart-dot" style={{ "--chart-value": "230", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "408", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="2" aria-hidden="true">May 31</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">May 31, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">230</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "378", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 1, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">178</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "410", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "880", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 2, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">410</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">470</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "160", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "263", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 3, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "819", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1 2" aria-hidden="true">Jun 4</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 4, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">439</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "140", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "228", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 5, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">140</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">88</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "250", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "544", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 6, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">250</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">294</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "370", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "693", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 7, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">370</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">323</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "320", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "705", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="2" aria-hidden="true">Jun 8</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 8, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">320</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">385</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "480", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "918", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 9, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">438</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "355", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 10, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">155</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "150", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "242", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 11, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">150</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">92</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "420", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "912", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1 2" aria-hidden="true">Jun 12</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 12, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">420</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">492</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "130", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "211", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 13, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">130</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">81</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "806", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 14, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">426</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "350", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "657", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 15, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">350</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">307</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "310", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "681", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="2" aria-hidden="true">Jun 16</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 16, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">310</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">371</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "520", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "995", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 17, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">520</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">475</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "170", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "277", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 18, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">170</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">107</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "290", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "631", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 19, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">290</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">341</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "450", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "858", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1 2" aria-hidden="true">Jun 20</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 20, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">450</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">408</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "210", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "379", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 21, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">210</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">169</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "270", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "587", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 22, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">270</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">317</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem" data-chart-range="3">
                  <span className="chart-dot" style={{ "--chart-value": "530", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "1010", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 23</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 23, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">530</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">480</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "180", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "312", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="2 3" aria-hidden="true">Jun 24</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 24, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">180</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">132</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "190", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "331", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 25</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 25, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">190</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">141</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "380", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "814", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 26</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 26, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">380</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">434</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "490", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "938", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 27</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 27, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">490</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">448</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "200", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "349", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="1 2 3" aria-hidden="true">Jun 28</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 28, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">200</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">149</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "160", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "263", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 29</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 29, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">160</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Desktop</span>
                        <span className="chart-tooltip-value">103</span>
                      </div>
                    </ChartTooltipContent>
                  </ChartTooltip>
                </div>
                <div className="chart-point" role="listitem">
                  <span className="chart-dot" style={{ "--chart-value": "400", "--chart-color": "var(--chart-2)" } as React.CSSProperties}></span>
                  <span className="chart-dot" style={{ "--chart-value": "846", "--chart-color": "var(--chart-1)" } as React.CSSProperties}></span>
                  <span className="chart-tick" data-chart-ticks="3" aria-hidden="true">Jun 30</span>
                  <ChartTooltip>
                    <ChartTooltipContent>
                      <div className="chart-tooltip-label">Jun 30, 2024</div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-2)" } as React.CSSProperties}></span>
                        <span className="chart-tooltip-name">Mobile</span>
                        <span className="chart-tooltip-value">400</span>
                      </div>
                      <div className="chart-tooltip-item">
                        <span className="chart-tooltip-indicator chart-tooltip-indicator-dot" style={{ "--chart-indicator": "var(--chart-1)" } as React.CSSProperties}></span>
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
