import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";
import { RISK_META, type RiskLevel } from "@/lib/gas";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/alerts")({
  head: () => ({
    meta: [
      { title: "Alert History — Gas Leakage Detection" },
      { name: "description", content: "Historical log of gas leakage alerts, sensor sources and severity levels." },
    ],
  }),
  component: Alerts,
});

const ALERTS: Array<{
  id: string;
  date: string;
  time: string;
  sensor: string;
  value: number;
  level: RiskLevel;
  action: string;
}> = [
  { id: "A-1042", date: "2026-07-05", time: "10:42:11", sensor: "Kitchen", value: 812, level: "danger", action: "Buzzer triggered" },
  { id: "A-1041", date: "2026-07-05", time: "09:15:03", sensor: "Boiler Room", value: 612, level: "warning", action: "Notification sent" },
  { id: "A-1040", date: "2026-07-05", time: "08:02:47", sensor: "Living Room", value: 240, level: "safe", action: "Auto cleared" },
  { id: "A-1039", date: "2026-07-04", time: "22:14:59", sensor: "Garage", value: 555, level: "warning", action: "Notification sent" },
  { id: "A-1038", date: "2026-07-04", time: "18:03:12", sensor: "Kitchen", value: 902, level: "danger", action: "Valve shut-off" },
  { id: "A-1037", date: "2026-07-04", time: "14:21:35", sensor: "Basement", value: 310, level: "safe", action: "Auto cleared" },
  { id: "A-1036", date: "2026-07-03", time: "20:55:04", sensor: "Kitchen", value: 660, level: "warning", action: "Notification sent" },
  { id: "A-1035", date: "2026-07-03", time: "11:11:11", sensor: "Boiler Room", value: 1050, level: "danger", action: "Evacuation alarm" },
];

function Alerts() {
  return (
    <AppLayout>
      <div className="mb-8">
        <p className="text-sm font-medium text-primary">History</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Alert History</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Complete log of AI-classified sensor events across all monitored zones.
        </p>
      </div>

      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Bell className="h-5 w-5 text-primary" />
            All alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Sensor</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ALERTS.map((a) => {
                  const m = RISK_META[a.level];
                  return (
                    <TableRow key={a.id} className="transition-colors hover:bg-accent/40">
                      <TableCell className="font-mono text-xs">{a.id}</TableCell>
                      <TableCell className="text-muted-foreground">{a.date}</TableCell>
                      <TableCell className="font-mono text-xs">{a.time}</TableCell>
                      <TableCell className="font-medium">{a.sensor}</TableCell>
                      <TableCell>{a.value} ppm</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(m.bg, m.text, "border-transparent")}>
                          {m.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{a.action}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
