import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { type Approval, type Leave, type LeaveStatus, type LeaveType, LEAVE_LABEL, seedApprovals, seedLeaves, seedPunches, ME } from "./data";
import { dayKey, daySpan, isInside, type Punch } from "./time";

export type Role = "calisan" | "yonetici";

interface Saved {
  role: Role | null;
  day: string;
  punches: Punch[];
  leaves: Leave[];
  approvals: Approval[];
}

interface Store extends Saved {
  /** False until what was saved on this phone has been read. */
  ready: boolean;
  signIn: (role: Role) => void;
  signOut: () => void;
  /** Records the next entry or exit and returns it. */
  punch: (point: string) => Punch;
  addLeave: (input: { type: LeaveType; from: Date; to: Date; note: string }) => void;
  decide: (id: string, status: LeaveStatus) => void;
  reset: () => void;
}

const KEY = "nova-pdks-ornek-v1";

function fresh(role: Role | null): Saved {
  const now = new Date();
  return { role, day: dayKey(now), punches: seedPunches(now.getTime()), leaves: seedLeaves(now), approvals: seedApprovals() };
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(() => fresh(null));
  const [ready, setReady] = useState(false);
  const latest = useRef(saved);
  latest.current = saved;

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (!alive || !raw) return;
        const parsed = JSON.parse(raw) as Saved;
        // A new day starts with its own card; requests and decisions stay.
        setSaved(parsed.day === dayKey(new Date()) ? parsed : { ...fresh(parsed.role), leaves: parsed.leaves, approvals: parsed.approvals });
      })
      .catch(() => {})
      .finally(() => {
        if (alive) setReady(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(saved)).catch(() => {});
  }, [ready, saved]);

  const signIn = useCallback((role: Role) => setSaved((s) => ({ ...s, role })), []);
  const signOut = useCallback(() => setSaved((s) => ({ ...s, role: null })), []);
  const reset = useCallback(() => setSaved((s) => fresh(s.role)), []);

  const punch = useCallback((point: string) => {
    const entry: Punch = { kind: isInside(latest.current.punches) ? "cikis" : "giris", at: Date.now(), point };
    setSaved((s) => ({ ...s, punches: [...s.punches, entry] }));
    return entry;
  }, []);

  const addLeave = useCallback((input: { type: LeaveType; from: Date; to: Date; note: string }) => {
    const id = `l${Date.now()}`;
    const days = daySpan(input.from, input.to);
    const leave: Leave = { id, type: input.type, from: input.from.getTime(), to: input.to.getTime(), note: input.note, status: "bekliyor" };
    const approval: Approval = {
      id: `a${Date.now()}`,
      who: ME.name,
      kind: LEAVE_LABEL[input.type],
      detail: input.note ? `${days} gün · ${input.note}` : `${days} gün`,
      status: "bekliyor",
      leaveId: id,
    };
    setSaved((s) => ({ ...s, leaves: [leave, ...s.leaves], approvals: [approval, ...s.approvals] }));
  }, []);

  const decide = useCallback((id: string, status: LeaveStatus) => {
    setSaved((s) => {
      const target = s.approvals.find((a) => a.id === id);
      return {
        ...s,
        approvals: s.approvals.map((a) => (a.id === id ? { ...a, status } : a)),
        leaves: target?.leaveId ? s.leaves.map((l) => (l.id === target.leaveId ? { ...l, status } : l)) : s.leaves,
      };
    });
  }, []);

  const value = useMemo<Store>(
    () => ({ ...saved, ready, signIn, signOut, punch, addLeave, decide, reset }),
    [saved, ready, signIn, signOut, punch, addLeave, decide, reset],
  );
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
