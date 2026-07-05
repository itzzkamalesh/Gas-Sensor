export type RiskLevel = "safe" | "warning" | "danger";

export function classifyGas(value: number): RiskLevel {
  if (value < 400) return "safe";
  if (value < 700) return "warning";
  return "danger";
}

export const RISK_META: Record<
  RiskLevel,
  { label: string; description: string; tone: string; ring: string; text: string; bg: string }
> = {
  safe: {
    label: "Safe",
    description: "Air quality is normal. No gas leakage detected.",
    tone: "success",
    ring: "ring-[color:var(--success)]/30",
    text: "text-[color:var(--success)]",
    bg: "bg-[color:var(--success)]/10",
  },
  warning: {
    label: "Warning",
    description: "Elevated gas levels detected. Investigate the area.",
    tone: "warning",
    ring: "ring-[color:var(--warning)]/30",
    text: "text-[color:var(--warning)]",
    bg: "bg-[color:var(--warning)]/10",
  },
  danger: {
    label: "Danger",
    description: "Critical gas concentration! Evacuate and ventilate.",
    tone: "destructive",
    ring: "ring-destructive/30",
    text: "text-destructive",
    bg: "bg-destructive/10",
  },
};
