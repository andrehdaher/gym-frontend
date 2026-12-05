import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { mockTrainees } from "../constants/trainees";
import type { Trainee } from "../types/trainee";

export type PackageId = Trainee["package"];
export interface GymPackage { id: PackageId; name: string; durationMonths: number; price: number }
interface GymData { trainees: Trainee[]; packages: GymPackage[] }
interface GymStore extends GymData {
  addTrainee: (trainee: Omit<Trainee, "id" | "status">) => void;
  renewSubscription: (id: string, packageId: PackageId) => void;
  updatePackage: (value: GymPackage) => void;
  updateTrainee: (value: Trainee) => void;
}
const initialPackages: GymPackage[] = [
  { id: "monthly", name: "شهرية", durationMonths: 1, price: 100000 },
  { id: "semiAnnual", name: "نصف سنوية", durationMonths: 6, price: 500000 },
  { id: "annual", name: "سنوية", durationMonths: 12, price: 900000 },
];
const storageKey = "gym-frontend-data-v1";
const StoreContext = createContext<GymStore | null>(null);
function readData(): GymData {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const data: GymData = JSON.parse(saved);
      if (Array.isArray(data.trainees) && Array.isArray(data.packages)) return { ...data, trainees: data.trainees.map((trainee) => ({ ...trainee, status: getStatus(trainee.expiryDate) })) };
    }
  } catch { /* A damaged or unavailable store falls back to sample data. */ }
  return { trainees: mockTrainees.map((trainee) => ({ ...trainee, status: getStatus(trainee.expiryDate) })), packages: initialPackages };
}
// eslint-disable-next-line react-refresh/only-export-components
export function getStatus(expiryDate: string): Trainee["status"] {
  const days = Math.ceil((new Date(`${expiryDate}T00:00:00`).getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000);
  return days < 0 ? "expired" : days <= 7 ? "expiring" : "active";
}
function addMonths(date: Date, months: number): string {
  const result = new Date(date);
  const day = result.getDate();
  result.setDate(1);
  result.setMonth(result.getMonth() + months);
  result.setDate(Math.min(day, new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate()));
  return `${result.getFullYear()}-${String(result.getMonth() + 1).padStart(2, "0")}-${String(result.getDate()).padStart(2, "0")}`;
}
export function GymStoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<GymData>(readData);
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch { /* UI remains usable when storage is unavailable. */ } }, [data]);
  const addTrainee: GymStore["addTrainee"] = (trainee) => setData((previous) => ({ ...previous, trainees: [{ ...trainee, id: crypto.randomUUID(), status: getStatus(trainee.expiryDate), history: [{ package: trainee.package, startDate: trainee.startDate ?? new Date().toISOString().slice(0, 10), expiryDate: trainee.expiryDate, price: previous.packages.find((item) => item.id === trainee.package)?.price ?? 0 }] }, ...previous.trainees] }));
  const renewSubscription: GymStore["renewSubscription"] = (id, packageId) => setData((previous) => {
    const duration = previous.packages.find((item) => item.id === packageId)?.durationMonths ?? 1;
    return { ...previous, trainees: previous.trainees.map((trainee) => {
      if (trainee.id !== id) return trainee;
      const start = new Date(Math.max(Date.now(), new Date(`${trainee.expiryDate}T00:00:00`).getTime()));
      const expiryDate = addMonths(start, duration);
      return { ...trainee, package: packageId, expiryDate, status: getStatus(expiryDate), history: [...(trainee.history ?? []), { package: packageId, startDate: start.toISOString().slice(0, 10), expiryDate, price: previous.packages.find((item) => item.id === packageId)?.price ?? 0 }] };
    }) };
  });
  const updatePackage: GymStore["updatePackage"] = (value) => setData((previous) => ({ ...previous, packages: previous.packages.map((item) => item.id === value.id ? value : item) }));
  const updateTrainee: GymStore["updateTrainee"] = (value) => setData((previous) => ({ ...previous, trainees: previous.trainees.map((item) => item.id === value.id ? { ...value, status: getStatus(value.expiryDate) } : item) }));
  return <StoreContext.Provider value={{ ...data, addTrainee, renewSubscription, updatePackage, updateTrainee }}>{children}</StoreContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export function useGymStore() { const store = useContext(StoreContext); if (!store) throw new Error("GymStoreProvider is missing"); return store; }
