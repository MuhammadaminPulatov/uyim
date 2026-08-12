export type Condition = "yaxshi" | "eskirgan" | "tamir" | "yangi";

export type Item = {
  id: string;
  name: string;
  room: string;
  category: string;
  emoji: string;
  qty: number;
  unit: string;
  condition: Condition;
  health: number; // 0-100
  checked: string;
};

export const conditionMeta: Record<
  Condition,
  { label: string; tone: "mint" | "sky" | "amber" | "rose" }
> = {
  yangi: { label: "Yangi", tone: "sky" },
  yaxshi: { label: "Yaxshi", tone: "mint" },
  eskirgan: { label: "Eskirgan", tone: "amber" },
  tamir: { label: "Ta'mir kerak", tone: "rose" },
};

export const toneClass = {
  mint: { bg: "bg-mint-soft", text: "text-mint", solid: "bg-mint" },
  sky: { bg: "bg-sky-soft", text: "text-sky", solid: "bg-sky" },
  amber: { bg: "bg-amber-soft", text: "text-amber", solid: "bg-amber" },
  rose: { bg: "bg-rose-soft", text: "text-rose", solid: "bg-rose" },
  lilac: { bg: "bg-lilac-soft", text: "text-lilac", solid: "bg-lilac" },
} as const;

export const rooms = ["Barchasi", "Oshxona", "Mehmonxona", "Yotoqxona", "Hammom", "Balkon"];

export const categories = [
  { emoji: "🛋️", label: "Mebel", count: 24, tone: "amber" as const },
  { emoji: "🔌", label: "Texnika", count: 18, tone: "sky" as const },
  { emoji: "🍽️", label: "Idish", count: 46, tone: "mint" as const },
  { emoji: "🧴", label: "Kimyo", count: 12, tone: "lilac" as const },
  { emoji: "🧰", label: "Asbob", count: 9, tone: "rose" as const },
];

export const items: Item[] = [
  {
    id: "1",
    name: "Muzlatgich Artel",
    room: "Oshxona",
    category: "Texnika",
    emoji: "🧊",
    qty: 1,
    unit: "dona",
    condition: "yaxshi",
    health: 82,
    checked: "12 Avg",
  },
  {
    id: "2",
    name: "Kir yuvish mashinasi",
    room: "Hammom",
    category: "Texnika",
    emoji: "🌀",
    qty: 1,
    unit: "dona",
    condition: "tamir",
    health: 34,
    checked: "8 Avg",
  },
  {
    id: "3",
    name: "Yumshoq divan",
    room: "Mehmonxona",
    category: "Mebel",
    emoji: "🛋️",
    qty: 2,
    unit: "dona",
    condition: "yaxshi",
    health: 76,
    checked: "2 Avg",
  },
  {
    id: "4",
    name: "Choy servizi",
    room: "Oshxona",
    category: "Idish",
    emoji: "🫖",
    qty: 12,
    unit: "dona",
    condition: "eskirgan",
    health: 55,
    checked: "29 Iyul",
  },
  {
    id: "5",
    name: "Changyutgich",
    room: "Mehmonxona",
    category: "Texnika",
    emoji: "🧹",
    qty: 1,
    unit: "dona",
    condition: "yangi",
    health: 98,
    checked: "Bugun",
  },
  {
    id: "6",
    name: "Yuvish vositasi",
    room: "Hammom",
    category: "Kimyo",
    emoji: "🧴",
    qty: 3,
    unit: "flakon",
    condition: "yaxshi",
    health: 64,
    checked: "5 Avg",
  },
];

export const alerts = [
  { emoji: "🌀", title: "Kir mashinasi ta'mir kutmoqda", meta: "Hammom · 3 kundan beri", tone: "rose" as const },
  { emoji: "🧴", title: "Yuvish vositasi tugayapti", meta: "Qoldi: 1 flakon", tone: "amber" as const },
  { emoji: "🔧", title: "Isitgich profilaktikasi", meta: "Rejalashtirilgan: 20 Avg", tone: "sky" as const },
];
