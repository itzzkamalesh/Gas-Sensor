import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind, Cpu, Brain, Layers } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AI Gas Leakage Detection System" },
      {
        name: "description",
        content: "Learn about the AI Gas Leakage Detection System — project overview, MQ-2 sensor, AI model and the tech stack.",
      },
    ],
  }),
  component: About,
});

const SECTIONS = [
  {
    icon: Wind,
    title: "Project Overview",
    body:
      "The AI Gas Leakage Detection System continuously monitors indoor air for combustible gases such as LPG, methane, propane and smoke. When abnormal concentrations are detected, an on-device AI model classifies the risk and triggers alerts in real time, helping prevent fire hazards and asphyxiation incidents.",
  },
  {
    icon: Cpu,
    title: "MQ-2 Gas Sensor",
    body:
      "The MQ-2 is a low-cost semiconductor gas sensor sensitive to LPG, i-butane, propane, methane, alcohol, hydrogen and smoke. Its analog output rises with gas concentration, providing a reliable signal for the AI classifier after normalisation and temperature compensation.",
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    body:
      "A lightweight classification model — trained on labelled sensor traces — maps normalised gas readings to Safe, Warning and Danger classes. Running at the edge keeps predictions instant, private and independent of network conditions.",
  },
  {
    icon: Layers,
    title: "Technologies Used",
    body: "React 19, TypeScript, Tailwind CSS v4, shadcn/ui, TanStack Router, Recharts and Lucide icons — packaged with Vite for a fast, modern developer experience.",
  },
];

function About() {
  return (
    <AppLayout>
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-medium text-primary">About</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Protecting spaces with intelligent gas detection
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          A modern IoT + AI reference project that combines an MQ-2 gas sensor with an on-device
          classifier to detect leaks earlier, more accurately and with fewer false alarms than
          threshold-only systems.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SECTIONS.map(({ icon: Icon, title, body }) => (
          <Card
            key={title}
            className="border-border/60 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5"
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </AppLayout>
  );
}
