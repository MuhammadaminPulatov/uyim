import { cn } from "@/lib/utils";
import { Home, Boxes, ScanLine, Bell, Settings2 } from "lucide-react";

export type TabKey = "uy" | "jihozlar" | "qoshish" | "ogohlik" | "uslub";

const tabs: { key: TabKey; icon: typeof Home; label: string }[] = [
  { key: "uy", icon: Home, label: "Uy" },
  { key: "jihozlar", icon: Boxes, label: "Jihozlar" },
  { key: "qoshish", icon: ScanLine, label: "Qo'shish" },
  { key: "ogohlik", icon: Bell, label: "Ogohlik" },
  { key: "uslub", icon: Settings2, label: "Uslub" },
];

export function BottomNav({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (t: TabKey) => void;
}) {
  return (
    <nav className="pointer-events-auto absolute inset-x-3 bottom-3 z-20">
      <div className="glass-strong glass-sheen flex items-center justify-between rounded-4xl px-3 py-2.5">
        {tabs.map(({ key, icon: Icon, label }) => {
          const isActive = active === key;
          const isCenter = key === "qoshish";
          if (isCenter) {
            return (
              <button
                key={key}
                onClick={() => onChange(key)}
                aria-label={label}
                className={cn(
                  "press -my-4 grid h-14 w-14 place-items-center rounded-3xl bg-primary text-primary-foreground",
                  "shadow-[0_16px_30px_-12px_var(--primary)]",
                )}
              >
                <Icon className="h-6 w-6" strokeWidth={2.2} />
              </button>
            );
          }
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              aria-label={label}
              className={cn(
                "press flex h-12 w-12 flex-col items-center justify-center gap-1 rounded-2xl",
                isActive ? "bg-secondary text-foreground" : "text-muted-foreground",
              )}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.4 : 1.9} />
              <span className="text-[9px] font-semibold tracking-wide">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
