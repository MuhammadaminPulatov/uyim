import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/uy/app-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Uy Jihozlari — uy inventari nazorati" },
      {
        name: "description",
        content:
          "Uydagi barcha jihozlar miqdori va holatini yuritish uchun liquid glass uslubidagi mobil ilova dizayni.",
      },
      { property: "og:title", content: "Uy Jihozlari — uy inventari nazorati" },
      {
        property: "og:description",
        content: "Jihozlar miqdori, holati va ogohlantirishlar — toza ranglar va shisha effektlari bilan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AppShell,
});
