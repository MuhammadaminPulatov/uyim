import { useState } from "react";
import homeBlur from "@/assets/home-blur.jpg";
import { BottomNav, type TabKey } from "./bottom-nav";
import { AddScreen, AlertsScreen, DashboardScreen, ItemsScreen } from "./screens";
import { StyleScreen } from "./style-screen";

export function AppShell() {
  const [tab, setTab] = useState<TabKey>("uy");

  return (
    <main className="min-h-screen bg-background">
      {/* Ambient backdrop that the glass layers refract */}
      <div className="fixed inset-0 -z-10">
        <img
          src={homeBlur}
          alt="Uy interyeri fon tasviri"
          width={1024}
          height={1280}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-background/55" />
        <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-mint-soft blur-3xl opacity-70" />
        <div className="absolute -right-20 top-2/3 h-72 w-72 rounded-full bg-sky-soft blur-3xl opacity-70" />
      </div>

      <div className="mx-auto flex min-h-screen w-full max-w-[420px] flex-col">
        <div className="relative min-h-screen flex-1">
          <div key={tab} className="h-full overflow-y-auto pt-2">
            {tab === "uy" && <DashboardScreen />}
            {tab === "jihozlar" && <ItemsScreen />}
            {tab === "qoshish" && <AddScreen />}
            {tab === "ogohlik" && <AlertsScreen />}
            {tab === "uslub" && <StyleScreen />}
          </div>
          <BottomNav active={tab} onChange={setTab} />
        </div>
      </div>
    </main>
  );
}
