import { useState } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog";
import { RecordForm } from "./workspace-page";
import type { TabSpec, WorkspaceRecord } from "@/lib/workspace-data";
import { usePanel } from "@/lib/panel-store";
import { usePlatform } from "@/lib/platform-store";
import type { Employee } from "@/lib/demo-data";
import type { Company } from "@/lib/platform-data";
const employeeSpec: TabSpec = {
  key: "employee",
  title: "Çalışan",
  description: "Örnek çalışan",
  create: "Çalışan ekle",
  fields: [
    { key: "name", label: "Ad soyad" },
    { key: "phone", label: "Telefon" },
    {
      key: "department",
      label: "Departman",
      type: "select",
      options: ["Üretim", "Depo", "Satış", "Ofis"],
    },
    { key: "title", label: "Görevi" },
    { key: "startDate", label: "İşe başlama" },
  ],
  samples: [],
};
const companySpec: TabSpec = {
  key: "company",
  title: "Firma",
  description: "Örnek firma",
  create: "Firma ekle",
  fields: [
    { key: "name", label: "Firma adı" },
    { key: "city", label: "Şehir" },
    {
      key: "plan",
      label: "Paket",
      type: "select",
      options: ["Başlangıç", "Standart", "Profesyonel", "Kurumsal"],
    },
    { key: "admin", label: "Yönetici" },
    { key: "phone", label: "Telefon" },
  ],
  samples: [],
};
function asRecord(id: string, values: Record<string, string>): WorkspaceRecord {
  return {
    id,
    section: "editor",
    tab: "editor",
    values,
    state: "Aktif",
    archived: false,
    history: [],
    replies: [],
    attachment: "",
  };
}
export function EmployeeEditor({ employee }: { employee?: Employee }) {
  const [open, setOpen] = useState(false);
  const { addEmployee, updateEmployee } = usePanel();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={employee ? "outline" : "default"}>
          {employee ? "Çalışan bilgilerini düzenle" : "Çalışan ekle"}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <RecordForm
          spec={employeeSpec}
          record={
            employee
              ? asRecord(employee.id, {
                  name: employee.name,
                  phone: employee.phone,
                  department: employee.department,
                  title: employee.title,
                  startDate: employee.startDate,
                })
              : undefined
          }
          onCancel={() => setOpen(false)}
          onSave={(values) => {
            const patch = {
              name: values["name"] ?? "",
              phone: values["phone"] ?? "",
              department: values["department"] ?? "",
              title: values["title"] ?? "",
              startDate: values["startDate"] ?? "",
            };
            if (employee) updateEmployee(employee.id, patch);
            else
              addEmployee({
                ...patch,
                id: `e-${crypto.randomUUID()}`,
                shift: "S",
                presence: "gelmedi",
                checkIn: null,
                checkOut: null,
                breakMin: 0,
                point: null,
                active: true,
                weeklyHours: 45,
                deviceBound: false,
                corrected: false,
              });
            setOpen(false);
            toast.success(employee ? "Çalışan güncellendi" : "Örnek çalışan eklendi");
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
export function CompanyEditor({ company }: { company?: Company }) {
  const [open, setOpen] = useState(false);
  const { setCompanies } = usePlatform();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={company ? "outline" : "default"}>
          {company ? "Firma bilgilerini düzenle" : "Firma ekle"}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <RecordForm
          spec={companySpec}
          record={
            company
              ? asRecord(company.id, {
                  name: company.name,
                  city: company.city,
                  plan: company.plan,
                  admin: company.admin,
                  phone: company.phone,
                })
              : undefined
          }
          onCancel={() => setOpen(false)}
          onSave={(values) => {
            const patch = {
              name: values["name"] ?? "",
              city: values["city"] ?? "",
              plan: values["plan"] ?? "",
              admin: values["admin"] ?? "",
              phone: values["phone"] ?? "",
            };
            setCompanies((list) =>
              company
                ? list.map((c) => (c.id === company.id ? { ...c, ...patch } : c))
                : [
                    ...list,
                    {
                      ...patch,
                      id: `c-${crypto.randomUUID()}`,
                      employees: 0,
                      status: "deneme",
                      note: "14 günlük örnek deneme",
                      joined: "16 Aralık 2026",
                    },
                  ],
            );
            setOpen(false);
            toast.success(company ? "Firma güncellendi" : "Örnek firma eklendi");
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
