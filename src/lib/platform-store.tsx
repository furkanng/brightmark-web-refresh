import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { COMPANIES, ORDERS, type Company, type Order } from "./platform-data";

export interface Plan {
  key: string;
  name: string;
  employeeLimit: number;
  monthly: number;
  yearly: number;
  tagline: string;
  featured: boolean;
}

// Default packages from the product document (TRY, VAT excluded).
export const DEFAULT_PLANS: Plan[] = [
  {
    key: "baslangic",
    name: "Başlangıç",
    employeeLimit: 10,
    monthly: 299,
    yearly: 2990,
    tagline: "Kafe, dükkân ve küçük ekipler",
    featured: false,
  },
  {
    key: "standart",
    name: "Standart",
    employeeLimit: 30,
    monthly: 599,
    yearly: 5990,
    tagline: "Büyüyen işletmeler",
    featured: true,
  },
  {
    key: "profesyonel",
    name: "Profesyonel",
    employeeLimit: 100,
    monthly: 1299,
    yearly: 12990,
    tagline: "Atölye ve fabrikalar",
    featured: false,
  },
  {
    key: "kurumsal",
    name: "Kurumsal",
    employeeLimit: 250,
    monthly: 2499,
    yearly: 24990,
    tagline: "Birden fazla lokasyon",
    featured: false,
  },
];

export const TRIAL_DAYS = 14;
export const VAT_RATE = 20;

export function formatTry(amount: number): string {
  return `${amount.toLocaleString("tr-TR")} ₺`;
}

interface PlatformValue {
  companies: Company[];
  setCompanies: React.Dispatch<React.SetStateAction<Company[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  plans: Plan[];
  updatePlan: (key: string, patch: Partial<Plan>) => void;
}

const PlatformContext = createContext<PlatformValue | null>(null);

/** Plans live above every page so the pricing page shows what the super admin edits. */
export function PlatformProvider({ children }: { children: ReactNode }) {
  const [companies, setCompanies] = useState(COMPANIES);
  const [orders, setOrders] = useState(ORDERS);
  const [plans, setPlans] = useState(DEFAULT_PLANS);
  const updatePlan = useCallback((key: string, patch: Partial<Plan>) => {
    setPlans((list) => list.map((p) => (p.key === key ? { ...p, ...patch } : p)));
  }, []);
  const value = useMemo(
    () => ({ plans, updatePlan, companies, setCompanies, orders, setOrders }),
    [plans, updatePlan, companies, orders],
  );
  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform(): PlatformValue {
  const value = useContext(PlatformContext);
  if (!value) throw new Error("usePlatform must be used inside PlatformProvider");
  return value;
}
