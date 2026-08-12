import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Glass({
  children,
  className,
  strong,
  sheen = true,
}: {
  children?: ReactNode;
  className?: string;
  strong?: boolean;
  sheen?: boolean;
}) {
  return (
    <div
      className={cn(
        strong ? "glass-strong" : "glass",
        sheen && "glass-sheen",
        "rounded-3xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SegmentArc({ value, goal }: { value: number; goal: number }) {
  const total = 15;
  const filled = Math.round((value / goal) * total);
  return (
    <div className="relative mx-auto h-[124px] w-[250px]">
      {Array.from({ length: total }).map((_, i) => {
        const angle = -90 + (i * 180) / (total - 1);
        const active = i < filled;
        return (
          <span
            key={i}
            className={cn(
              "absolute left-1/2 top-full h-[28px] w-[20px] rounded-[9px] transition-colors duration-500",
              active ? "bg-primary" : "bg-muted",
            )}
            style={{
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-100px)`,
            }}
          />
        );
      })}
    </div>
  );
}

export function Pill({
  children,
  tone = "mint",
  className,
}: {
  children: ReactNode;
  tone?: "mint" | "sky" | "amber" | "rose" | "lilac";
  className?: string;
}) {
  const map = {
    mint: "bg-mint-soft text-mint",
    sky: "bg-sky-soft text-sky",
    amber: "bg-amber-soft text-amber",
    rose: "bg-rose-soft text-rose",
    lilac: "bg-lilac-soft text-lilac",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold",
        map[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Meter({ value, tone = "mint" }: { value: number; tone?: "mint" | "sky" | "amber" | "rose" }) {
  const solid = {
    mint: "bg-mint",
    sky: "bg-sky",
    amber: "bg-amber",
    rose: "bg-rose",
  } as const;
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
      <div
        className={cn("h-full rounded-full transition-all duration-700", solid[tone])}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
