import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Flame, Thermometer, Droplets, Brain, ShieldCheck, Activity } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts";
import { AppLayout } from "@/components/AppLayout";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { classifyGas, RISK_META } from "@/lib/gas";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — AI Gas Leakage Detection System" },
      {
        name: "description",
        content:
          "Real-time gas sensor monitoring dashboard with AI-powered leakage prediction, temperature, humidity and risk analysis.",
      },
      { property: "og:title", content: "AI Gas Leakage Detection Dashboard" },
      {
        property: "og:description",
        content: "Monitor MQ-2 gas sensor readings, predictions and alerts in real time.",
      },
    ],
  }),
  component: Dashboard,
});

type Point = { t: string; gas: number };

function seed(len = 20): Point[] {
  const now = Date.now();
  return Array.from({ length: len }, (_, i) => {
    const t = new Date(now - (len - i) * 30_000);
    return {
      t: t.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      gas: Math.round(200 + Math.random() * 350 + Math.sin(i / 2) * 60),
    };
  });
}

const RECENT_ALERTS = [
  { id: 1, time: "10:42:11", level: "danger", value: 812, note: "Kitchen sensor" },
  { id: 2, time: "09:15:03", level: "warning", value: 612, note: "Boiler room" },
  { id: 3, time: "08:02:47", level: "safe", value: 240, note: "All clear" },
  { id: 4, time: "07:31:20", level: "warning", value: 555, note: "Garage" },
] as const;

function Dashboard() {
  const [data, setData] = useState<Point[]>(() => seed());
  const [env, setEnv] = useState({ temp: 24.3, hum: 48 });

  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) => {
        const next: Point = {
          t: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }),
          gas: Math.round(200 + Math.random() * 500 + Math.sin(Date.now() / 5000) * 80),
        };
        return [...prev.slice(-19), next];
      });
      setEnv({
        temp: +(23 + Math.random() * 3).toFixed(1),
        hum: Math.round(42 + Math.random() * 15),
      });
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const current = data[data.length - 1]?.gas ?? 0;
  const risk = classifyGas(current);
  const meta = RISK_META[risk];

  return (
    <AppLayout>
      <div className="mb-8 flex flex-col gap-1">
        <p className="text-sm font-medium text-primary">Live monitoring</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Detection Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Real-time readings from the MQ-2 sensor array with AI-based risk classification.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Gas Sensor"
          value={current}
          unit="ppm"
          icon={<Flame className="h-5 w-5" />}
          hint="MQ-2 analog reading"
          tone={risk === "safe" ? "success" : risk === "warning" ? "warning" : "destructive"}
        />
        <StatCard
          label="Temperature"
          value={env.temp}
          unit="°C"
          icon={<Thermometer className="h-5 w-5" />}
          hint="Ambient"
          tone="primary"
        />
        <StatCard
          label="Humidity"
          value={env.hum}
          unit="%"
          icon={<Droplets className="h-5 w-5" />}
          hint="Relative"
          tone="primary"
        />
        <StatCard
          label="AI Prediction"
          value={meta.label}
          icon={<Brain className="h-5 w-5" />}
          hint="Model v1.2"
          tone={risk === "safe" ? "success" : risk === "warning" ? "warning" : "destructive"}
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card
          className={cn(
            "lg:col-span-2 border-border/60 transition-all",
            risk === "danger" && "animate-pulse-glow",
          )}
        >
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Risk Level</CardTitle>
              <p className="text-sm text-muted-foreground">{meta.description}</p>
            </div>
            <Badge
              className={cn(
                "px-3 py-1 text-xs font-semibold uppercase tracking-wider",
                meta.bg,
                meta.text,
              )}
              variant="outline"
            >
              {meta.label}
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="relative h-3 overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-700",
                  risk === "safe" && "bg-[color:var(--success)]",
                  risk === "warning" && "bg-[color:var(--warning)]",
                  risk === "danger" && "bg-destructive",
                )}
                style={{ width: `${Math.min(100, (current / 1000) * 100)}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>400 · Safe</span>
              <span>700 · Warn</span>
              <span>1000+ · Danger</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ShieldCheck className="h-5 w-5 text-[color:var(--success)]" />
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <StatusRow label="MQ-2 Sensor" ok />
            <StatusRow label="AI Model" ok />
            <StatusRow label="Cloud Sync" ok />
            <StatusRow label="Alert Service" ok />
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 border-border/60">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="h-5 w-5 text-primary" />
              Gas Sensor Trend
            </CardTitle>
            <p className="text-sm text-muted-foreground">Last 10 minutes · updates every 2.5s</p>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gasGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="t" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} domain={[0, 1000]} />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    color: "var(--popover-foreground)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="gas"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  fill="url(#gasGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6 border-border/60">
        <CardHeader>
          <CardTitle className="text-lg">Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Note</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {RECENT_ALERTS.map((a) => {
                const m = RISK_META[a.level];
                return (
                  <TableRow key={a.id}>
                    <TableCell className="font-mono text-xs">{a.time}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={cn(m.bg, m.text, "border-transparent")}>
                        {m.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{a.value} ppm</TableCell>
                    <TableCell className="text-muted-foreground">{a.note}</TableCell>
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

function StatusRow({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="flex items-center gap-2">
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            ok ? "bg-[color:var(--success)]" : "bg-destructive",
          )}
        />
        <span className="text-xs font-medium">{ok ? "Online" : "Offline"}</span>
      </span>
    </div>
  );
}
