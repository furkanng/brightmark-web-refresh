import type { AndroidSymbol, SFSymbol } from "expo-symbols";

export interface AppTab {
  name: string;
  title: string;
  sf: { default: SFSymbol; selected: SFSymbol };
  md: AndroidSymbol;
  web: AndroidSymbol;
}

// One list per role; the phone and Quick view layouts both map over these.
export const employeeTabs: AppTab[] = [
  { name: "bugun", title: "Bugün", sf: { default: "clock", selected: "clock.fill" }, md: "schedule", web: "schedule" },
  { name: "kayitlar", title: "Kayıtlar", sf: { default: "list.bullet", selected: "list.bullet" }, md: "format_list_bulleted", web: "format_list_bulleted" },
  { name: "izinler", title: "İzinler", sf: { default: "calendar", selected: "calendar" }, md: "calendar_today", web: "calendar_today" },
  { name: "hesap", title: "Hesap", sf: { default: "person", selected: "person.fill" }, md: "person", web: "person" },
];

export const adminTabs: AppTab[] = [
  { name: "ozet", title: "Bugün", sf: { default: "house", selected: "house.fill" }, md: "home", web: "home" },
  { name: "onaylar", title: "Onaylar", sf: { default: "checkmark.circle", selected: "checkmark.circle.fill" }, md: "check_circle", web: "check_circle" },
  { name: "ekip", title: "Ekip", sf: { default: "person.2", selected: "person.2.fill" }, md: "group", web: "group" },
  { name: "profil", title: "Hesap", sf: { default: "person", selected: "person.fill" }, md: "person", web: "person" },
];

/** Android's selected-tab pill: the primary at a light tint. */
export const accentTint = { light: "#dde9f9", dark: "#182c55" } as const;
