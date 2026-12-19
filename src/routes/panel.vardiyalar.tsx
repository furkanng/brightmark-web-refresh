import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Initials, PageHeader, Panel } from "@/components/panel-ui";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TODAY_INDEX, WEEK_DAYS } from "@/lib/demo-data";
import { usePanel } from "@/lib/panel-store";
import { SHIFTS, type ShiftCode } from "@/lib/puantaj";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/panel/vardiyalar")({
  head: () =>
    pageHead("Vardiyalar", "Haftalık vardiya planı: kim, hangi gün, hangi saatte çalışıyor."),
  component: ShiftsPage,
});

const shiftStyles: Record<ShiftCode, string> = {
  S: "bg-accent text-accent-foreground",
  A: "bg-warning-soft text-warning",
  G: "bg-foreground text-background",
  I: "bg-success-soft text-success",
  T: "bg-muted text-muted-foreground",
};
const CODES = Object.keys(SHIFTS) as ShiftCode[];

function ShiftsPage() {
  const { employees, schedule, setShift } = usePanel();

  return (
    <>
      <PageHeader
        actions={
          <Button asChild variant="outline">
            <Link to="/panel/vardiya-tanimlari">Tanımlar ve atamalar</Link>
          </Button>
        }
        title="Vardiyalar"
        description="14 – 20 Aralık haftası. Değiştirmek için bir kutuya tıklayın."
      />
      <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
        {CODES.map((code) => (
          <li key={code} className="flex items-center gap-2">
            <span className={cn("inline-block size-3 rounded-full", shiftStyles[code])} />
            {SHIFTS[code].label}
            {SHIFTS[code].hours ? ` (${SHIFTS[code].hours})` : ""}
          </li>
        ))}
      </ul>
      <Panel className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="border-b text-xs text-muted-foreground">
            <tr>
              <th className="px-5 py-3 text-left font-medium">Çalışan</th>
              {WEEK_DAYS.map((day, index) => (
                <th
                  key={day.short}
                  className={cn("px-1 py-3 font-medium", index === TODAY_INDEX && "text-primary")}
                >
                  {day.short} {day.date}
                  {index === TODAY_INDEX ? <span className="block text-[10px]">Bugün</span> : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {employees
              .filter((e) => e.active)
              .map((e) => (
                <tr key={e.id}>
                  <td className="px-5 py-2">
                    <div className="flex items-center gap-3">
                      <Initials name={e.name} className="size-8" />
                      <span className="font-medium whitespace-nowrap text-foreground">
                        {e.name}
                      </span>
                    </div>
                  </td>
                  {(schedule[e.id] ?? []).map((code, index) => {
                    const day = WEEK_DAYS[index];
                    return (
                      <td key={index} className="px-1 py-2 text-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            aria-label={`${e.name}, ${day?.short ?? ""} ${day?.date ?? ""}: ${SHIFTS[code].label}. Değiştir`}
                            className={cn(
                              "w-full min-w-16 cursor-pointer rounded-lg px-2 py-1.5 text-xs font-semibold transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                              shiftStyles[code],
                            )}
                          >
                            {SHIFTS[code].label}
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="center">
                            {CODES.map((option) => (
                              <DropdownMenuItem
                                key={option}
                                onSelect={() => setShift(e.id, index, option)}
                              >
                                <span
                                  className={cn("size-2.5 rounded-full", shiftStyles[option])}
                                />
                                {SHIFTS[option].label}
                                {SHIFTS[option].hours ? (
                                  <span className="ml-auto pl-4 text-xs text-muted-foreground">
                                    {SHIFTS[option].hours}
                                  </span>
                                ) : null}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    );
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
