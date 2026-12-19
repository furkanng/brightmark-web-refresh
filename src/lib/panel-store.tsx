import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import {
  APPROVALS,
  EMPLOYEES,
  MODULES,
  QR_POINTS,
  RULES,
  SCHEDULE,
  type Approval,
  type Employee,
  type Module,
  type QrPoint,
  type Rule,
} from "./demo-data";
import type { ShiftCode } from "./puantaj";

interface PanelValue {
  employees: Employee[];
  addEmployee: (employee: Employee) => void;
  updateEmployee: (id: string, patch: Partial<Employee>) => void;
  approvals: Approval[];
  resolveApproval: (id: string) => void;
  restoreApproval: (approval: Approval) => void;
  qrPoints: QrPoint[];
  addQrPoint: (point: QrPoint) => void;
  updateQrPoint: (id: string, patch: Partial<QrPoint>) => void;
  modules: Module[];
  toggleModule: (key: string) => void;
  rules: Rule[];
  toggleRule: (key: string) => void;
  schedule: Record<string, ShiftCode[]>;
  setShift: (employeeId: string, dayIndex: number, shift: ShiftCode) => void;
}

const PanelContext = createContext<PanelValue | null>(null);

/** Holds the panel's sample data in memory so actions on one page show up on the others. */
export function PanelProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState(EMPLOYEES);
  const [approvals, setApprovals] = useState(APPROVALS);
  const [qrPoints, setQrPoints] = useState(QR_POINTS);
  const [modules, setModules] = useState(MODULES);
  const [rules, setRules] = useState(RULES);
  const [schedule, setSchedule] = useState(SCHEDULE);

  const addEmployee = useCallback((employee: Employee) => {
    setEmployees((list) => [...list, employee]);
    setSchedule((list) => ({
      ...list,
      [employee.id]: Array.from({ length: 7 }, () => employee.shift),
    }));
  }, []);
  const updateEmployee = useCallback((id: string, patch: Partial<Employee>) => {
    setEmployees((list) => list.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  }, []);
  const resolveApproval = useCallback((id: string) => {
    setApprovals((list) => list.filter((a) => a.id !== id));
  }, []);
  const restoreApproval = useCallback((approval: Approval) => {
    setApprovals((list) => {
      if (list.some((a) => a.id === approval.id)) return list;
      // Put it back where it was in the original order.
      const order = APPROVALS.map((a) => a.id);
      return [...list, approval].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    });
  }, []);
  const addQrPoint = useCallback((point: QrPoint) => {
    setQrPoints((list) => [...list, point]);
  }, []);
  const updateQrPoint = useCallback((id: string, patch: Partial<QrPoint>) => {
    setQrPoints((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);
  const toggleModule = useCallback((key: string) => {
    setModules((list) =>
      list.map((m) =>
        m.key === key && m.state !== "soon" ? { ...m, state: m.state === "on" ? "off" : "on" } : m,
      ),
    );
  }, []);
  const toggleRule = useCallback((key: string) => {
    setRules((list) => list.map((r) => (r.key === key ? { ...r, on: !r.on } : r)));
  }, []);
  const setShift = useCallback((employeeId: string, dayIndex: number, shift: ShiftCode) => {
    setSchedule((s) => {
      const week = s[employeeId];
      if (!week) return s;
      return { ...s, [employeeId]: week.map((code, i) => (i === dayIndex ? shift : code)) };
    });
  }, []);

  const value = useMemo<PanelValue>(
    () => ({
      employees,
      addEmployee,
      updateEmployee,
      approvals,
      resolveApproval,
      restoreApproval,
      qrPoints,
      addQrPoint,
      updateQrPoint,
      modules,
      toggleModule,
      rules,
      toggleRule,
      schedule,
      setShift,
    }),
    [
      employees,
      addEmployee,
      updateEmployee,
      approvals,
      resolveApproval,
      restoreApproval,
      qrPoints,
      addQrPoint,
      updateQrPoint,
      modules,
      toggleModule,
      rules,
      toggleRule,
      schedule,
      setShift,
    ],
  );

  return <PanelContext.Provider value={value}>{children}</PanelContext.Provider>;
}

export function usePanel(): PanelValue {
  const value = useContext(PanelContext);
  if (!value) throw new Error("usePanel must be used inside PanelProvider");
  return value;
}
