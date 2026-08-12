import { Glass, Meter, Pill, SegmentArc } from "./glass";
import { alerts, categories, conditionMeta, items } from "@/lib/inventory-data";
import { Bell, CalendarDays, ChevronRight, Plus, Search, Star, Sparkle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

function Header({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between px-4 pt-3">
      <Glass strong className="press grid h-11 w-11 place-items-center rounded-2xl">
        <CalendarDays className="h-[18px] w-[18px] text-foreground" strokeWidth={2} />
      </Glass>
      <h1 className="text-[15px] font-semibold">{title}</h1>
      <Glass strong className="press relative grid h-11 w-11 place-items-center rounded-2xl">
        <Bell className="h-[18px] w-[18px] text-foreground" strokeWidth={2} />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose" />
      </Glass>
    </div>
  );
}

export function DashboardScreen() {
  const total = 109;
  const ok = 86;
  return (
    <div className="space-y-4 pb-32">
      <Header title="Uy holati" />

      <Glass strong className="mx-4 px-5 pb-6 pt-7">
        <div className="relative">
          <SegmentArc value={ok} goal={total} />
          <div className="absolute inset-x-0 bottom-1 text-center">
          <Sparkle className="mx-auto h-4 w-4 text-primary" />
          <p className="mt-1 text-[11px] font-medium text-muted-foreground">12 Avgust</p>
          <p className="font-display text-[34px] font-semibold leading-none">{ok} / {total}</p>
            <p className="mt-1 text-[12px] font-semibold text-primary">Jihozlar soz holatda</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[
            { l: "Yaxshi", v: "86", cls: "text-mint" },
            { l: "Eskirgan", v: "17", cls: "text-amber" },
            { l: "Ta'mir", v: "6", cls: "text-rose" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl bg-secondary/70 px-3 py-2.5 text-center">
              <p className={cn("font-display text-lg font-semibold", s.cls)}>{s.v}</p>
              <p className="text-[10px] font-medium text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </Glass>

      <Glass className="press mx-4 flex items-center justify-center gap-2 py-3.5 text-[13px] font-semibold text-muted-foreground">
        <Plus className="h-4 w-4" /> Yangi jihoz qo'shish
      </Glass>

      <div className="flex items-center justify-between px-5 pt-1">
        <h2 className="text-[15px] font-semibold">Kategoriyalar</h2>
        <span className="text-[12px] font-medium text-muted-foreground">Barchasi</span>
      </div>
      <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-1">
        {categories.map((c) => (
          <Glass key={c.label} strong className="press min-w-[92px] rounded-3xl px-3 py-3 text-center">
            <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-xl">
              {c.emoji}
            </div>
            <p className="mt-2 text-[12px] font-semibold">{c.label}</p>
            <p className="text-[10px] text-muted-foreground">{c.count} dona</p>
          </Glass>
        ))}
      </div>

      <div className="flex items-center justify-between px-5 pt-1">
        <h2 className="text-[15px] font-semibold">Diqqat talab</h2>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="space-y-2.5 px-4">
        {alerts.map((a) => (
          <Glass key={a.title} strong className="press flex items-center gap-3 px-3.5 py-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary text-lg">{a.emoji}</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold">{a.title}</p>
              <p className="text-[11px] text-muted-foreground">{a.meta}</p>
            </div>
            <Pill tone={a.tone}>!</Pill>
          </Glass>
        ))}
      </div>
    </div>
  );
}

export function ItemsScreen() {
  const [room, setRoom] = useState("Barchasi");
  const list = room === "Barchasi" ? items : items.filter((i) => i.room === room);
  return (
    <div className="space-y-4 pb-32">
      <Header title="Jihozlar ro'yxati" />

      <div className="flex items-center gap-2.5 px-4">
        <Glass strong className="flex flex-1 items-center gap-2 px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <span className="text-[13px] text-muted-foreground">Jihoz nomi yoki xona…</span>
        </Glass>
        <Glass strong className="press grid h-11 w-11 place-items-center rounded-2xl">
          <Star className="h-4 w-4 text-amber" />
        </Glass>
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4">
        {["Barchasi", "Oshxona", "Mehmonxona", "Yotoqxona", "Hammom"].map((r) => (
          <button
            key={r}
            onClick={() => setRoom(r)}
            className={cn(
              "press whitespace-nowrap rounded-full px-4 py-2 text-[12px] font-semibold",
              room === r
                ? "bg-ink text-ink-foreground"
                : "glass text-muted-foreground",
            )}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="space-y-3 px-4">
        {list.map((i) => {
          const meta = conditionMeta[i.condition];
          return (
            <Glass key={i.id} strong className="press px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-2xl">
                  {i.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold">{i.name}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {i.room} · oxirgi tekshiruv {i.checked}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-semibold leading-none">{i.qty}</p>
                  <p className="text-[10px] text-muted-foreground">{i.unit}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <Pill tone={meta.tone}>{meta.label}</Pill>
                <div className="flex-1">
                  <Meter value={i.health} tone={meta.tone} />
                </div>
                <span className="text-[11px] font-semibold text-muted-foreground">{i.health}%</span>
              </div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}

export function AddScreen() {
  const [qty, setQty] = useState(1);
  const [cond, setCond] = useState<keyof typeof conditionMeta>("yaxshi");
  return (
    <div className="space-y-4 pb-32">
      <Header title="Jihoz qo'shish" />

      <Glass strong className="mx-4 px-4 py-5">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Nomi</p>
        <div className="mt-2 rounded-2xl bg-secondary/70 px-4 py-3 text-[14px] font-medium">
          Mikroto'lqinli pech
        </div>

        <p className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Xona</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {["Oshxona", "Mehmonxona", "Yotoqxona", "Hammom"].map((r, idx) => (
            <span
              key={r}
              className={cn(
                "press rounded-full px-3.5 py-2 text-[12px] font-semibold",
                idx === 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
              )}
            >
              {r}
            </span>
          ))}
        </div>

        <p className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Miqdori</p>
        <div className="mt-2 flex items-center gap-4">
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="press grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-xl font-semibold"
          >
            −
          </button>
          <span className="font-display text-2xl font-semibold">{qty}</span>
          <button
            onClick={() => setQty((q) => q + 1)}
            className="press grid h-11 w-11 place-items-center rounded-2xl bg-primary text-xl font-semibold text-primary-foreground"
          >
            +
          </button>
          <span className="text-[12px] text-muted-foreground">dona</span>
        </div>

        <p className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Holati</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(Object.keys(conditionMeta) as (keyof typeof conditionMeta)[]).map((k) => {
            const m = conditionMeta[k];
            const active = cond === k;
            return (
              <button
                key={k}
                onClick={() => setCond(k)}
                className={cn(
                  "press rounded-2xl px-3 py-3 text-[12px] font-semibold",
                  active ? "bg-ink text-ink-foreground" : "bg-secondary text-muted-foreground",
                )}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </Glass>

      <button className="press mx-4 block w-[calc(100%-2rem)] rounded-3xl bg-ink py-4 text-[14px] font-semibold text-ink-foreground">
        Saqlash
      </button>
    </div>
  );
}

export function AlertsScreen() {
  return (
    <div className="space-y-4 pb-32">
      <Header title="Ogohlantirishlar" />
      <div className="space-y-3 px-4">
        {[...alerts, ...alerts].map((a, i) => (
          <Glass key={i} strong className="press flex items-start gap-3 px-4 py-4">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-lg">{a.emoji}</div>
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-semibold">{a.title}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{a.meta}</p>
              <div className="mt-2.5 flex gap-2">
                <span className="press rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-ink-foreground">
                  Bajarildi
                </span>
                <span className="press rounded-full bg-secondary px-3 py-1.5 text-[11px] font-semibold text-muted-foreground">
                  Keyinroq
                </span>
              </div>
            </div>
            <Pill tone={a.tone}>Yangi</Pill>
          </Glass>
        ))}
      </div>
    </div>
  );
}
