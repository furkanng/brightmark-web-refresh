import { createContext, useContext, useState, type ReactNode } from "react";
import { initialRecords, type WorkspaceRecord } from "./workspace-data";
interface DemoValue {
  records: WorkspaceRecord[];
  save: (record: WorkspaceRecord) => void;
  events: string[];
  reset: () => void;
}
const DemoContext = createContext<DemoValue | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState(initialRecords);
  const [events, setEvents] = useState<string[]>([]);
  function save(record: WorkspaceRecord) {
    setRecords((list) =>
      list.some((r) => r.id === record.id)
        ? list.map((r) => (r.id === record.id ? record : r))
        : [record, ...list],
    );
    setEvents((list) => [
      `${record.values["name"] ?? record.values["title"] ?? record.values["company"] ?? "Kayıt"} · ${record.history.at(-1) ?? record.state}`,
      ...list,
    ]);
  }
  function reset() {
    setRecords(initialRecords());
    setEvents([]);
  }
  return (
    <DemoContext.Provider value={{ records, save, events, reset }}>{children}</DemoContext.Provider>
  );
}
export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("Örnek veri sağlayıcısı bulunamadı");
  return context;
}
