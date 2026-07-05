import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  unit,
  icon,
  hint,
  tone = "primary",
}: {
  label: string;
  value: string | number;
  unit?: string;
  icon: ReactNode;
  hint?: string;
  tone?: "primary" | "success" | "warning" | "destructive";
}) {
  const toneMap = {
    primary: "from-primary/15 to-primary/5 text-primary",
    success: "from-[color:var(--success)]/15 to-[color:var(--success)]/5 text-[color:var(--success)]",
    warning: "from-[color:var(--warning)]/15 to-[color:var(--warning)]/5 text-[color:var(--warning)]",
    destructive: "from-destructive/15 to-destructive/5 text-destructive",
  } as const;

  return (
    <Card className="overflow-hidden border-border/60 transition-all hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {label}
            </p>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight">{value}</span>
              {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
            </div>
            {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
          </div>
          <div
            className={cn(
              "grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br",
              toneMap[tone],
            )}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
