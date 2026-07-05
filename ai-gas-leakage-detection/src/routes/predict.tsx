import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { classifyGas, RISK_META } from "@/lib/gas";
import { cn } from "@/lib/utils";
import { CheckCircle2, AlertTriangle, Flame, Brain } from "lucide-react";

export const Route = createFileRoute("/predict")({
  head: () => ({
    meta: [
      { title: "AI Prediction — Gas Leakage Detection" },
      {
        name: "description",
        content: "Interactive AI prediction tool for gas sensor values with Safe, Warning and Danger classification.",
      },
    ],
  }),
  component: Predict,
});

function Predict() {
  const [value, setValue] = useState(320);
  const risk = classifyGas(value);
  const meta = RISK_META[risk];
  const Icon = risk === "safe" ? CheckCircle2 : risk === "warning" ? AlertTriangle : Flame;

  return (
    <AppLayout>
      <div className="mb-8">
        <p className="text-sm font-medium text-primary">AI model</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Gas Leakage Prediction</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Adjust the sensor value below and see the AI classification instantly.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3 border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              Sensor Input
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-3">
              <div className="flex items-end justify-between">
                <Label className="text-sm text-muted-foreground">Gas concentration (ppm)</Label>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">{value}</span>
                  <span className="text-sm text-muted-foreground">ppm</span>
                </div>
              </div>
              <Slider
                value={[value]}
                onValueChange={(v) => setValue(v[0])}
                min={0}
                max={1200}
                step={1}
                className="py-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0</span>
                <span className="text-[color:var(--success)]">400 Safe</span>
                <span className="text-[color:var(--warning)]">700 Warning</span>
                <span className="text-destructive">1000+ Danger</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="manual" className="text-sm text-muted-foreground">
                Or type a value
              </Label>
              <Input
                id="manual"
                type="number"
                min={0}
                max={1200}
                value={value}
                onChange={(e) => setValue(Math.min(1200, Math.max(0, Number(e.target.value) || 0)))}
              />
            </div>
          </CardContent>
        </Card>

        <Card
          className={cn(
            "lg:col-span-2 border-border/60 transition-all",
            meta.bg,
            "ring-1",
            meta.ring,
          )}
        >
          <CardHeader>
            <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Prediction
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4 py-6 text-center">
            <div
              className={cn(
                "grid h-24 w-24 place-items-center rounded-full bg-background/60 shadow-inner",
                meta.text,
              )}
            >
              <Icon className="h-12 w-12" strokeWidth={2} />
            </div>
            <div>
              <div className={cn("text-3xl font-bold tracking-tight", meta.text)}>{meta.label}</div>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">{meta.description}</p>
            </div>

            <div className="mt-4 grid w-full grid-cols-3 gap-2 text-xs">
              <Chip active={risk === "safe"} tone="success" label="Safe" />
              <Chip active={risk === "warning"} tone="warning" label="Warning" />
              <Chip active={risk === "danger"} tone="destructive" label="Danger" />
            </div>
          </CardContent>
        </Card>
        <Card className="lg:col-span-5 border-border/60">
  <CardHeader>
    <CardTitle>🤖 AI Recommendation</CardTitle>
  </CardHeader>

  <CardContent>

    {risk === "safe" && (
      <>
        <h3 className="font-bold text-green-600">Environment is Safe</h3>

        <p className="mt-2">
          Gas concentration is within the normal range.
        </p>

        <ul className="list-disc ml-5 mt-3">
          <li>Continue monitoring.</li>
          <li>No immediate action required.</li>
          <li>Inspect the sensor periodically.</li>
        </ul>
      </>
    )}

    {risk === "warning" && (
      <>
        <h3 className="font-bold text-yellow-600">
          Possible Gas Leakage
        </h3>

        <p className="mt-2">
          Gas concentration is increasing.
        </p>

        <ul className="list-disc ml-5 mt-3">
          <li>Check gas pipes.</li>
          <li>Open windows.</li>
          <li>Monitor the sensor continuously.</li>
        </ul>
      </>
    )}

    {risk === "danger" && (
      <>
        <h3 className="font-bold text-red-600">
          Dangerous Gas Level
        </h3>

        <p className="mt-2">
          Immediate action is required.
        </p>

        <ul className="list-disc ml-5 mt-3">
          <li>Evacuate immediately.</li>
          <li>Turn OFF the gas supply.</li>
          <li>Do NOT switch ON electrical devices.</li>
          <li>Call emergency services.</li>
        </ul>
      </>
    )}

  </CardContent>
</Card>
      </div>
    </AppLayout>
  );
}

function Chip({
  active,
  tone,
  label,
}: {
  active: boolean;
  tone: "success" | "warning" | "destructive";
  label: string;
}) {
  const toneClass =
    tone === "success"
      ? "bg-[color:var(--success)] text-[color:var(--success-foreground)]"
      : tone === "warning"
        ? "bg-[color:var(--warning)] text-[color:var(--warning-foreground)]"
        : "bg-destructive text-destructive-foreground";
  return (
    <div
      className={cn(
        "rounded-lg px-2 py-1.5 font-semibold uppercase tracking-wider transition-all",
        active ? toneClass : "bg-muted text-muted-foreground",
      )}
    >
      {label}
    </div>
  );
}
