import { Glass, Meter, Pill } from "./glass";
import { cn } from "@/lib/utils";
import { Check, Loader2, X } from "lucide-react";

const swatches = [
  { name: "background", cls: "bg-background" },
  { name: "foreground / ink", cls: "bg-ink" },
  { name: "primary", cls: "bg-primary" },
  { name: "mint", cls: "bg-mint" },
  { name: "sky", cls: "bg-sky" },
  { name: "amber", cls: "bg-amber" },
  { name: "rose", cls: "bg-rose" },
  { name: "lilac", cls: "bg-lilac" },
  { name: "secondary", cls: "bg-secondary" },
  { name: "muted", cls: "bg-muted" },
];

export function StyleScreen() {
  return (
    <div className="space-y-5 pb-32 pt-4">
      <div className="px-5">
        <h1 className="font-display text-[22px] font-semibold">Dizayn tizimi</h1>
        <p className="text-[12px] text-muted-foreground">Liquid glass · toza ranglar palitrasi</p>
      </div>

      <Glass strong className="mx-4 px-4 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Ranglar</p>
        <div className="mt-3 grid grid-cols-5 gap-2.5">
          {swatches.map((s) => (
            <div key={s.name} className="text-center">
              <div className={cn("h-11 w-full rounded-2xl border border-glass-border", s.cls)} />
              <p className="mt-1 text-[9px] font-medium text-muted-foreground">{s.name}</p>
            </div>
          ))}
        </div>
      </Glass>

      <Glass strong className="mx-4 px-4 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Tugmalar holati</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="press rounded-full bg-ink px-4 py-2.5 text-[12px] font-semibold text-ink-foreground">
            Asosiy
          </span>
          <span className="press rounded-full bg-primary px-4 py-2.5 text-[12px] font-semibold text-primary-foreground">
            Aksent
          </span>
          <span className="glass press rounded-full px-4 py-2.5 text-[12px] font-semibold">Shisha</span>
          <span className="rounded-full bg-secondary px-4 py-2.5 text-[12px] font-semibold text-muted-foreground opacity-50">
            O'chirilgan
          </span>
          <span className="press inline-flex items-center gap-1.5 rounded-full bg-secondary px-4 py-2.5 text-[12px] font-semibold text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Yuklanmoqda
          </span>
        </div>
      </Glass>

      <Glass strong className="mx-4 px-4 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Holat nishonlari</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Pill tone="sky">Yangi</Pill>
          <Pill tone="mint">
            <Check className="h-3 w-3" /> Yaxshi
          </Pill>
          <Pill tone="amber">Eskirgan</Pill>
          <Pill tone="rose">
            <X className="h-3 w-3" /> Ta'mir kerak
          </Pill>
          <Pill tone="lilac">Zaxirada</Pill>
        </div>
        <div className="mt-4 space-y-2.5">
          <Meter value={92} tone="mint" />
          <Meter value={58} tone="amber" />
          <Meter value={27} tone="rose" />
        </div>
      </Glass>

      <Glass strong className="mx-4 px-4 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Tipografiya</p>
        <p className="mt-2 font-display text-[26px] font-semibold leading-tight">Uy jihozlari</p>
        <p className="font-display text-[16px] font-semibold">Sarlavha · Outfit</p>
        <p className="text-[13px] text-muted-foreground">Matn · Manrope 13/20</p>
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Yorliq · 11 uppercase</p>
      </Glass>

      <Glass strong className="mx-4 px-4 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Sirtlar</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5 text-center text-[10px] font-semibold text-muted-foreground">
          <div className="glass grid h-16 place-items-center rounded-2xl">glass</div>
          <div className="glass-strong grid h-16 place-items-center rounded-2xl">strong</div>
          <div className="grid h-16 place-items-center rounded-2xl bg-secondary">solid</div>
        </div>
      </Glass>
    </div>
  );
}
