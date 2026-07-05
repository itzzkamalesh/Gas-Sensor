import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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
import { Activity, Thermometer, Droplets, Flame } from "lucide-react";
import { classifyGas, RISK_META } from "@/lib/gas";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sensors")({
  head: () => ({
    meta: [
      { title: "Sensor Data — Gas Leakage Detection" },
      { name: "description", content: "Simulated sensor readings from the MQ-2 gas sensor array, temperature and humidity probes." },
    ],
  }),
  component: Sensors,
});

type Reading = { id: number; time: string; gas: number; temp: number; hum: number };

function makeReading(id: number): Reading {
  return {
    id,
    time: new Date(Date.now() - id * 8000).toLocaleTimeString(),
    gas: Math.round(180 + Math.random() * 700),
    temp: +(22 + Math.random() * 5).toFixed(1),
    hum: Math.round(38 + Math.random() * 25),
  };
}

function Sensors() {
  const [rows, setRows] = useState<Reading[]>(() =>
    Array.from({ length: 12 }, (_, i) => makeReading(i)),
  );

  useEffect(() => {
    const id = setInterval(() => {
      setRows((prev) => [
        { ...makeReading(0), time: new Date().toLocaleTimeString() },
        ...prev.slice(0, 11),
      ]);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const latest = rows[0];

  return (
    <AppLayout>
      <div className="mb-8">
        <p className="text-sm font-medium text-primary">Live feed</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Sensor Data</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Simulated readings streaming from the MQ-2 gas sensor and environmental probes.
        </p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <MiniStat icon={<Flame className="h-4 w-4" />} label="Latest Gas" value={`${latest.gas} ppm`} />
        <MiniStat icon={<Thermometer className="h-4 w-4" />} label="Temperature" value={`${latest.temp} °C`} />
        <MiniStat icon={<Droplets className="h-4 w-4" />} label="Humidity" value={`${latest.hum}%`} />
      </div>

      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="h-5 w-5 text-primary" />
            Recent Readings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Gas (ppm)</TableHead>
                <TableHead>Temp (°C)</TableHead>
                <TableHead>Humidity (%)</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => {
                const risk = classifyGas(r.gas);
                const m = RISK_META[risk];
                return (
                  <TableRow key={r.id + r.time} className="animate-fade-in">
                    <TableCell className="font-mono text-xs">{r.time}</TableCell>
                    <TableCell className="font-semibold">{r.gas}</TableCell>
                    <TableCell>{r.temp}</TableCell>
                    <TableCell>{r.hum}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(m.bg, m.text, "border-transparent")}>
                        {m.label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppLayout>
  );
}

function MiniStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <Card className="border-border/60">
      <CardContent className="flex items-center justify-between p-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-bold">{value}</p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}
